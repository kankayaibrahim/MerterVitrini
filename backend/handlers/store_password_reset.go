package handlers

import (
	"bytes"
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"strings"
	"time"

	"mertervitrini/backend/db"
	"mertervitrini/backend/pkg/httpclient"
	"mertervitrini/backend/pkg/httpx"
	"mertervitrini/backend/pkg/mailer"

	"github.com/jackc/pgx/v5"
)

const (
	passwordResetTokenTTL = 1 * time.Hour
	minResetPasswordLen   = 8
	maxResetPasswordLen   = 128

	msgNeutralForgotPassword  = "E-posta adresiniz sistemimizde kayıtlıysa, şifre sıfırlama bağlantısı gönderilmiştir."
	msgInvalidResetToken      = "Şifre sıfırlama bağlantısı geçersiz veya kullanılmış."
	msgExpiredResetToken      = "Şifre sıfırlama bağlantısının süresi dolmuştur. Lütfen yeni bir talep oluşturun."
	msgResetAccountBlocked    = "Hesabınız aktif değil veya engellenmiş. Lütfen destek ekibiyle iletişime geçin."
	msgResetEmailRequired     = "Geçerli bir e-posta adresi giriniz."
	msgResetPasswordTooShort  = "Yeni şifreniz en az 8 karakter olmalıdır."
	msgResetPasswordTooLong   = "Yeni şifreniz en fazla 128 karakter olabilir."
	msgResetUpdateFailed      = "Şifre güncellenemedi. Lütfen tekrar deneyin."
	msgResetInternalError     = "İç sunucu hatası oluştu."
	msgResetSuccess           = "Şifreniz başarıyla güncellendi. Yeni şifrenizle giriş yapabilirsiniz."
)

type forgotPasswordRequest struct {
	Email        string `json:"email"`
	Lang         string `json:"lang"`
	CaptchaToken string `json:"captcha_token"`
	WebsiteHP    string `json:"website_hp"`
}

type resetPasswordRequest struct {
	Token       string `json:"token"`
	NewPassword string `json:"new_password"`
}

func hashPasswordResetToken(raw string) string {
	sum := sha256.Sum256([]byte(strings.TrimSpace(raw)))
	return hex.EncodeToString(sum[:])
}

func maskResetEmail(email string) string {
	trimmed := strings.TrimSpace(email)
	atIdx := strings.Index(trimmed, "@")
	if atIdx <= 0 || atIdx == len(trimmed)-1 {
		return ""
	}
	local := trimmed[:atIdx]
	domain := trimmed[atIdx:]
	runes := []rune(local)
	if len(runes) <= 2 {
		return string(runes[0]) + "***" + domain
	}
	return string(runes[0]) + "***" + string(runes[len(runes)-1]) + domain
}

// ForgotPassword issues a single-use 1-hour password reset token and mails it to the customer without leaking account existence.
func (h *StoreAuthHandler) ForgotPassword(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.Error(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var req forgotPasswordRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		httpx.Error(w, http.StatusBadRequest, "Geçersiz istek gövdesi")
		return
	}

	if req.WebsiteHP != "" {
		httpx.JSON(w, http.StatusOK, map[string]any{
			"sent":    true,
			"message": msgNeutralForgotPassword,
		})
		return
	}

	req.Email = strings.TrimSpace(strings.ToLower(req.Email))
	if req.Email == "" || !strings.Contains(req.Email, "@") {
		httpx.Error(w, http.StatusBadRequest, msgResetEmailRequired)
		return
	}

	captchaValid, captchaErr := verifyPublicFormReCaptcha(h.Cfg, req.CaptchaToken, "forgot_password", false)
	if captchaErr != nil {
		log.Printf("[AUTH ERROR] forgot-password reCAPTCHA validation error: %v", captchaErr)
		httpx.Error(w, http.StatusBadRequest, captchaErr.Error())
		return
	}
	if !captchaValid {
		httpx.Error(w, http.StatusBadRequest, "Güvenlik doğrulaması (reCAPTCHA) başarısız oldu. Lütfen tekrar deneyin.")
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	var userID, firstName, dbEmail, preferredLang string
	var isActive, isBlocked bool
	err := db.Pool.QueryRow(ctx, `
		SELECT id, COALESCE(first_name, ''), email, COALESCE(is_active, true), COALESCE(is_blocked, false), COALESCE(preferred_lang, 'tr')
		FROM identity.users
		WHERE LOWER(email) = LOWER($1)
		LIMIT 1
	`, req.Email).Scan(&userID, &firstName, &dbEmail, &isActive, &isBlocked, &preferredLang)

	if err == nil && isActive && !isBlocked {
		rawToken, tokErr := generateVerificationToken()
		if tokErr != nil {
			log.Printf("[FORGOT PASSWORD ERROR] token generation failed: %v", tokErr)
			httpx.Error(w, http.StatusInternalServerError, msgResetInternalError)
			return
		}
		tokenHash := hashPasswordResetToken(rawToken)
		expiresAt := time.Now().Add(passwordResetTokenTTL)

		_, updErr := db.Pool.Exec(ctx, `
			UPDATE identity.users
			SET password_reset_token_hash = $1,
			    password_reset_expires_at = $2,
			    updated_at = CURRENT_TIMESTAMP
			WHERE id = $3
		`, tokenHash, expiresAt, userID)
		if updErr != nil {
			log.Printf("[FORGOT PASSWORD ERROR] DB update failed for %s: %v", dbEmail, updErr)
			httpx.Error(w, http.StatusInternalServerError, msgResetInternalError)
			return
		}

		emailLang := strings.TrimSpace(req.Lang)
		if emailLang == "" {
			emailLang = preferredLang
		}
		mailer.SendCustomerPasswordResetEmail(h.Cfg, firstName, dbEmail, rawToken, emailLang)

		RecordMemberActivityAsync(r, MemberActivityInput{
			UserID:        userID,
			EventType:     "password_reset_requested",
			EventCategory: "auth",
			Title:         "Şifre sıfırlama bağlantısı talep etti",
			Subtitle:      "IP: " + getClientIP(r),
			EntityType:    "user",
			EntityID:      userID,
		})
	} else if err != nil && !errors.Is(err, pgx.ErrNoRows) {
		log.Printf("[FORGOT PASSWORD ERROR] DB query failed for %s: %v", req.Email, err)
		httpx.Error(w, http.StatusInternalServerError, msgResetInternalError)
		return
	}

	httpx.JSON(w, http.StatusOK, map[string]any{
		"sent":    true,
		"message": msgNeutralForgotPassword,
	})
}

type passwordResetLookup struct {
	UserID    string
	Email     string
	IsActive  bool
	IsBlocked bool
	ExpiresAt sql.NullTime
}

func lookupUserByPasswordResetToken(ctx context.Context, rawToken string) (*passwordResetLookup, int, string, string) {
	trimmed := strings.TrimSpace(rawToken)
	if trimmed == "" {
		return nil, http.StatusBadRequest, "invalid", msgInvalidResetToken
	}

	tokenHash := hashPasswordResetToken(trimmed)
	var rec passwordResetLookup
	err := db.Pool.QueryRow(ctx, `
		SELECT id, email, COALESCE(is_active, true), COALESCE(is_blocked, false), password_reset_expires_at
		FROM identity.users
		WHERE password_reset_token_hash = $1
		LIMIT 1
	`, tokenHash).Scan(&rec.UserID, &rec.Email, &rec.IsActive, &rec.IsBlocked, &rec.ExpiresAt)

	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, http.StatusBadRequest, "invalid", msgInvalidResetToken
		}
		log.Printf("[RESET PASSWORD ERROR] DB lookup failed: %v", err)
		return nil, http.StatusInternalServerError, "error", msgResetInternalError
	}

	if !rec.IsActive || rec.IsBlocked {
		return nil, http.StatusForbidden, "blocked", msgResetAccountBlocked
	}
	if !rec.ExpiresAt.Valid || time.Now().After(rec.ExpiresAt.Time) {
		return nil, http.StatusBadRequest, "expired", msgExpiredResetToken
	}

	return &rec, http.StatusOK, "", ""
}

// ValidatePasswordResetToken verifies whether a reset token is valid and unexpired before rendering the new-password form.
func (h *StoreAuthHandler) ValidatePasswordResetToken(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		httpx.Error(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	rec, statusCode, code, errMsg := lookupUserByPasswordResetToken(ctx, r.URL.Query().Get("token"))
	if errMsg != "" {
		httpx.JSON(w, statusCode, map[string]any{
			"valid": false,
			"code":  code,
			"error": errMsg,
		})
		return
	}

	httpx.JSON(w, http.StatusOK, map[string]any{
		"valid":        true,
		"email_masked": maskResetEmail(rec.Email),
	})
}

func (h *StoreAuthHandler) resolveKeycloakCustomerID(ctx context.Context, adminToken, fallbackID, email string) string {
	lookupURL := fmt.Sprintf("%s/admin/realms/%s/users?email=%s&exact=true", h.Cfg.KeycloakURL, h.Cfg.KeycloakRealm, url.QueryEscape(email))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, lookupURL, nil)
	if err != nil {
		return fallbackID
	}
	req.Header.Set("Authorization", authBearerPrefix+adminToken)

	resp, err := httpclient.FastClient.Do(req)
	if err != nil {
		return fallbackID
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return fallbackID
	}

	var users []struct {
		ID string `json:"id"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&users); err != nil || len(users) == 0 || users[0].ID == "" {
		return fallbackID
	}
	return users[0].ID
}

func (h *StoreAuthHandler) resetKeycloakCustomerPassword(ctx context.Context, localUserID, email, newPassword string) error {
	adminToken, err := h.getAdminAccessToken(ctx)
	if err != nil {
		return fmt.Errorf("keycloak admin token failed: %w", err)
	}

	kcUserID := h.resolveKeycloakCustomerID(ctx, adminToken, localUserID, email)
	if kcUserID == "" {
		return errors.New("keycloak user id not resolved")
	}

	payload, err := json.Marshal(map[string]any{
		"type":      "password",
		"value":     newPassword,
		"temporary": false,
	})
	if err != nil {
		return err
	}

	resetURL := fmt.Sprintf("%s/admin/realms/%s/users/%s/reset-password", h.Cfg.KeycloakURL, h.Cfg.KeycloakRealm, kcUserID)
	req, err := http.NewRequestWithContext(ctx, http.MethodPut, resetURL, bytes.NewReader(payload))
	if err != nil {
		return err
	}
	req.Header.Set(headerContentType, mimeApplicationJSON)
	req.Header.Set("Authorization", authBearerPrefix+adminToken)

	resp, err := httpclient.FastClient.Do(req)
	if err != nil {
		return fmt.Errorf("keycloak reset-password request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusNoContent && resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("keycloak reset-password status %d: %s", resp.StatusCode, string(body))
	}

	return nil
}

// ResetPassword validates the single-use reset token, updates the customer's Keycloak password, and clears the token.
func (h *StoreAuthHandler) ResetPassword(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		httpx.Error(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}

	var req resetPasswordRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		httpx.Error(w, http.StatusBadRequest, "Geçersiz istek gövdesi")
		return
	}

	if strings.TrimSpace(req.Token) == "" {
		httpx.Error(w, http.StatusBadRequest, msgInvalidResetToken)
		return
	}
	if len(req.NewPassword) < minResetPasswordLen {
		httpx.Error(w, http.StatusBadRequest, msgResetPasswordTooShort)
		return
	}
	if len(req.NewPassword) > maxResetPasswordLen {
		httpx.Error(w, http.StatusBadRequest, msgResetPasswordTooLong)
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 15*time.Second)
	defer cancel()

	rec, statusCode, _, errMsg := lookupUserByPasswordResetToken(ctx, req.Token)
	if errMsg != "" {
		httpx.Error(w, statusCode, errMsg)
		return
	}

	if err := h.resetKeycloakCustomerPassword(ctx, rec.UserID, rec.Email, req.NewPassword); err != nil {
		log.Printf("[RESET PASSWORD ERROR] Keycloak update failed for %s: %v", rec.Email, err)
		httpx.Error(w, http.StatusBadGateway, msgResetUpdateFailed)
		return
	}

	if _, updErr := db.Pool.Exec(ctx, `
		UPDATE identity.users
		SET password_reset_token_hash = NULL,
		    password_reset_expires_at = NULL,
		    updated_at = CURRENT_TIMESTAMP
		WHERE id = $1
	`, rec.UserID); updErr != nil {
		log.Printf("[RESET PASSWORD WARNING] Failed to clear token for %s: %v", rec.UserID, updErr)
	}

	RecordMemberActivityAsync(r, MemberActivityInput{
		UserID:        rec.UserID,
		EventType:     "password_reset_completed",
		EventCategory: "auth",
		Title:         "Şifresini başarıyla sıfırladı",
		Subtitle:      "IP: " + getClientIP(r),
		EntityType:    "user",
		EntityID:      rec.UserID,
	})

	httpx.JSON(w, http.StatusOK, map[string]any{
		"success": true,
		"message": msgResetSuccess,
	})
}

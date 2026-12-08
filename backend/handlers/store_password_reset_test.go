package handlers

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestHashPasswordResetToken(t *testing.T) {
	first := hashPasswordResetToken("  sample-token-123  ")
	second := hashPasswordResetToken("sample-token-123")
	other := hashPasswordResetToken("sample-token-124")

	if len(first) != 64 {
		t.Fatalf("expected 64 hex chars, got %d (%s)", len(first), first)
	}
	if first != second {
		t.Fatalf("expected deterministic trimmed hash, got %s vs %s", first, second)
	}
	if first == other {
		t.Fatal("expected distinct tokens to produce distinct hashes")
	}
}

func TestMaskResetEmail(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"sheri@gmail.com", "s***i@gmail.com"},
		{"ab@example.com", "a***@example.com"},
		{"a@example.com", "a***@example.com"},
		{"invalid-email", ""},
		{"@example.com", ""},
	}

	for _, tc := range cases {
		if got := maskResetEmail(tc.in); got != tc.want {
			t.Errorf("maskResetEmail(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestForgotPasswordValidation(t *testing.T) {
	h := &StoreAuthHandler{}

	req := httptest.NewRequest(http.MethodPost, "/api/v1/store/auth/forgot-password", strings.NewReader(`{"email":"bad"}`))
	rec := httptest.NewRecorder()
	h.ForgotPassword(rec, req)

	if rec.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for invalid email, got %d (%s)", rec.Code, rec.Body.String())
	}

	hpReq := httptest.NewRequest(http.MethodPost, "/api/v1/store/auth/forgot-password", strings.NewReader(`{"email":"bot@example.com","website_hp":"filled"}`))
	hpRec := httptest.NewRecorder()
	h.ForgotPassword(hpRec, hpReq)

	if hpRec.Code != http.StatusOK {
		t.Fatalf("expected neutral 200 for honeypot request, got %d", hpRec.Code)
	}
}

func TestResetPasswordValidation(t *testing.T) {
	h := &StoreAuthHandler{}

	shortReq := httptest.NewRequest(http.MethodPost, "/api/v1/store/auth/reset-password", strings.NewReader(`{"token":"abc","new_password":"short"}`))
	shortRec := httptest.NewRecorder()
	h.ResetPassword(shortRec, shortReq)

	if shortRec.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for short password, got %d (%s)", shortRec.Code, shortRec.Body.String())
	}

	missingTokReq := httptest.NewRequest(http.MethodPost, "/api/v1/store/auth/reset-password", strings.NewReader(`{"token":"","new_password":"ValidPassword123"}`))
	missingTokRec := httptest.NewRecorder()
	h.ResetPassword(missingTokRec, missingTokReq)

	if missingTokRec.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for missing token, got %d (%s)", missingTokRec.Code, missingTokRec.Body.String())
	}
}

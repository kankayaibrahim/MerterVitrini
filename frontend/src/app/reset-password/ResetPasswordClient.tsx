"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { getCategoryPrefix, normalizeLangCode } from "@/app/i18n";
import { getPasswordResetCopy, PasswordResetCopy } from "@/app/reset-password/translations";

type PageStatus = "validating" | "invalid" | "ready" | "success";

interface ValidateResponse {
  readonly valid?: boolean;
  readonly code?: string;
  readonly error?: string;
  readonly email_masked?: string;
}

function getHomePath(lang: string): string {
  const safe = normalizeLangCode(lang);
  return safe === "tr" ? "/" : `/${getCategoryPrefix(safe)}`;
}

function resolveInvalidDescription(code: string, serverErr: string, copy: PasswordResetCopy): string {
  if (code === "expired") {
    return copy.expiredLinkDesc;
  }
  return serverErr || copy.invalidLinkDesc;
}

export default function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const rawToken = (searchParams.get("token") || "").trim();
  const safeLang = normalizeLangCode(searchParams.get("lang") || "tr");
  const copy = getPasswordResetCopy(safeLang);
  const homeHref = getHomePath(safeLang);
  const dir = safeLang === "ar" ? "rtl" : "ltr";

  const [status, setStatus] = useState<PageStatus>(() => (rawToken ? "validating" : "invalid"));
  const [maskedEmail, setMaskedEmail] = useState("");
  const [invalidCode, setInvalidCode] = useState("invalid");
  const [invalidReason, setInvalidReason] = useState(() => (rawToken ? "" : copy.invalidLinkDesc));

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!rawToken) {
      return;
    }

    let active = true;
    fetch(`/api/v1/store/auth/reset-password/validate?token=${encodeURIComponent(rawToken)}`)
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as ValidateResponse;
        if (!active) return;
        if (!res.ok || !data.valid) {
          setInvalidCode(data.code || "invalid");
          setInvalidReason(data.error || copy.invalidLinkDesc);
          setStatus("invalid");
          return;
        }
        setMaskedEmail(data.email_masked || "");
        setStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setInvalidCode("invalid");
        setInvalidReason(copy.networkError);
        setStatus("invalid");
      });

    return () => {
      active = false;
    };
  }, [rawToken, copy.invalidLinkDesc, copy.networkError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (newPassword.length < 8) {
      setFormError(copy.passwordMinLengthError);
      return;
    }
    if (newPassword !== confirmPassword) {
      setFormError(copy.passwordMismatchError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/v1/store/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: rawToken,
          new_password: newPassword,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        success?: boolean;
      };
      if (!response.ok || !data.success) {
        throw new Error(data.error || copy.requestFailedError);
      }
      setStatus("success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : copy.networkError;
      setFormError(msg || copy.requestFailedError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      dir={dir}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50/40 flex flex-col items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md bg-white border border-cultured rounded-3xl shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-cultured pb-4">
          <Link
            href={homeHref}
            className="text-lg font-black tracking-tight text-eerie-black hover:text-salmon-pink transition-colors"
          >
            MERTER VİTRİNİ
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cultured text-eerie-black">
            <KeyRound className="w-3.5 h-3.5 text-salmon-pink" />
            B2B
          </span>
        </div>

        {status === "validating" && (
          <div className="py-10 flex flex-col items-center text-center gap-3">
            <Loader2 className="w-8 h-8 text-salmon-pink animate-spin" />
            <p className="text-sm font-semibold text-sonic-silver">{copy.validatingText}</p>
          </div>
        )}

        {status === "invalid" && (
          <div className="space-y-5 text-center py-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg font-extrabold text-eerie-black">{copy.invalidLinkTitle}</h1>
              <p className="text-xs sm:text-sm font-semibold text-sonic-silver leading-relaxed">
                {resolveInvalidDescription(invalidCode, invalidReason, copy)}
              </p>
            </div>
            <Link
              href={homeHref}
              className="w-full py-3 px-4 bg-eerie-black hover:bg-salmon-pink text-white rounded-xl text-xs font-extrabold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.returnToStoreBtn}</span>
            </Link>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-5 text-center py-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-lg font-extrabold text-eerie-black">{copy.successTitle}</h1>
              <p className="text-xs sm:text-sm font-semibold text-sonic-silver leading-relaxed">
                {copy.successDesc}
              </p>
            </div>
            <Link
              href={homeHref}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2 shadow-md"
            >
              <span>{copy.returnToStoreBtn}</span>
            </Link>
          </div>
        )}

        {status === "ready" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <h1 className="text-xl font-extrabold text-eerie-black">{copy.pageTitle}</h1>
              <p className="text-xs font-semibold text-sonic-silver leading-relaxed">
                {copy.pageSubtitle}
              </p>
              {maskedEmail && (
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cultured text-xs font-bold text-eerie-black">
                  <span>{copy.accountEmailLabel}:</span>
                  <span className="font-mono text-salmon-pink">{maskedEmail}</span>
                </div>
              )}
            </div>

            {formError && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 rounded-xl p-3 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-eerie-black uppercase tracking-wider mb-2">
                {copy.newPasswordLabel}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-spanish-gray">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showNewPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-cultured border border-cultured rounded-xl text-xs sm:text-sm font-semibold text-onyx placeholder-spanish-gray focus:outline-none focus:border-salmon-pink focus:bg-white transition-all"
                  placeholder={copy.newPasswordPlaceholder}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={showNewPassword ? copy.hidePasswordLabel : copy.showPasswordLabel}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-spanish-gray hover:text-eerie-black bg-transparent border-none cursor-pointer"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-eerie-black uppercase tracking-wider mb-2">
                {copy.confirmPasswordLabel}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-spanish-gray">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-cultured border border-cultured rounded-xl text-xs sm:text-sm font-semibold text-onyx placeholder-spanish-gray focus:outline-none focus:border-salmon-pink focus:bg-white transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? copy.hidePasswordLabel : copy.showPasswordLabel}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-spanish-gray hover:text-eerie-black bg-transparent border-none cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-eerie-black hover:bg-salmon-pink text-white rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-md disabled:bg-spanish-gray select-none active:scale-[0.98]"
            >
              {submitting ? copy.submittingNewPasswordBtn : copy.submitNewPasswordBtn}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { getCategoryPrefix, normalizeLangCode } from "@/app/i18n";
import { getPasswordResetCopy } from "@/app/reset-password/translations";
import { executeRecaptchaAction } from "@/utils/recaptcha";

interface ForgotPasswordFormProps {
  readonly lang: string;
  readonly initialEmail: string;
  readonly onBackToLogin: () => void;
  readonly onClose: () => void;
}

export default function ForgotPasswordForm({
  lang,
  initialEmail,
  onBackToLogin,
  onClose,
}: ForgotPasswordFormProps) {
  const safeLang = normalizeLangCode(lang);
  const copy = getPasswordResetCopy(safeLang);
  const [email, setEmail] = useState(initialEmail);
  const [websiteHp, setWebsiteHp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail?.includes("@")) {
      setError(copy.invalidEmailError);
      return;
    }

    setLoading(true);
    try {
      const captchaToken = await executeRecaptchaAction("forgot_password", safeLang).catch(
        () => ""
      );

      const response = await fetch("/api/v1/store/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          lang: safeLang,
          captcha_token: captchaToken,
          website_hp: websiteHp,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };
      if (!response.ok) {
        throw new Error(data.error || copy.requestFailedError);
      }

      setSentMessage(data.message || copy.forgotSentFallback);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : copy.networkError;
      setError(message || copy.requestFailedError);
    } finally {
      setLoading(false);
    }
  };

  if (sentMessage) {
    return (
      <div className="space-y-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-900 space-y-2">
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{copy.forgotSentTitle}</span>
          </div>
          <p className="text-xs font-semibold leading-relaxed text-emerald-800">{sentMessage}</p>
          <p className="text-[11px] font-semibold text-emerald-700">{copy.forgotSentHint}</p>
        </div>

        <button
          type="button"
          onClick={onBackToLogin}
          className="w-full py-3 bg-eerie-black hover:bg-salmon-pink text-white rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.backToLogin}</span>
        </button>

        <div className="text-center pt-1">
          <Link
            href={`/${getCategoryPrefix(safeLang)}/contact`}
            onClick={onClose}
            className="text-xs font-bold text-sonic-silver hover:text-salmon-pink underline transition-colors"
          >
            {copy.contactSupportLink}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
        <input
          type="text"
          name="website_hp"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-extrabold text-eerie-black">{copy.forgotTitle}</h3>
        <p className="text-xs font-semibold text-sonic-silver leading-relaxed">{copy.forgotDesc}</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 rounded-xl p-3 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-eerie-black uppercase tracking-wider mb-2">
          {copy.emailLabel}
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-spanish-gray">
            <Mail className="w-4 h-4" />
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-cultured border border-cultured rounded-xl text-xs sm:text-sm font-semibold text-onyx placeholder-spanish-gray focus:outline-none focus:border-salmon-pink focus:bg-white transition-all duration-200"
            placeholder={copy.emailPlaceholder}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-eerie-black hover:bg-salmon-pink text-white rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-md disabled:bg-spanish-gray select-none active:scale-[0.98]"
      >
        {loading ? copy.sendingResetLinkBtn : copy.sendResetLinkBtn}
      </button>

      <button
        type="button"
        onClick={onBackToLogin}
        className="w-full py-2.5 bg-cultured hover:bg-zinc-200 text-eerie-black rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 border-none"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{copy.backToLogin}</span>
      </button>
    </form>
  );
}

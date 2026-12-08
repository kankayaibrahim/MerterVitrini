import React, { Suspense } from "react";
import type { Metadata } from "next";
import ResetPasswordClient from "./ResetPasswordClient";

export const metadata: Metadata = {
  title: "Şifre Sıfırlama | Merter Vitrini",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-xs font-bold text-sonic-silver">
          Yükleniyor...
        </div>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  );
}

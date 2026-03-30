"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LoginHero } from "@/components/login/login-hero";
import { LanguageSelector } from "@/components/layout/language-selector";
import type { Locale } from "@/i18n/translations";

type LoginPageClientProps = {
  initialLocale: Locale;
  error?: string;
};

export function LoginPageClient({
  initialLocale,
  error,
}: LoginPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  return (
    <div className="min-h-screen bg-[#00101A] relative overflow-hidden">
      <Image
        src="/images/bg-keyvisual.webp"
        alt=""
        fill
        priority
        className="object-cover z-0"
        aria-hidden="true"
      />

      <div className="gradient-hero-overlay absolute inset-0 z-[1]" />
      <div className="gradient-bottom-overlay absolute inset-0 z-[2]" />

      <Header
        locale={locale}
        languageSelector={
          <LanguageSelector locale={locale} onLocaleChange={setLocale} />
        }
      />

      <LoginHero error={error} locale={locale} />

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <Footer locale={locale} />
      </div>
    </div>
  );
}

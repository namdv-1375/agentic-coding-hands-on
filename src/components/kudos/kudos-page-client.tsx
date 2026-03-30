"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/translations";
import { AuthenticatedHeader } from "@/components/homepage/authenticated-header";

type KudosPageClientProps = {
  initialLocale: Locale;
  userRole?: string;
  children: React.ReactNode;
};

export function KudosPageClient({
  initialLocale,
  userRole,
  children,
}: KudosPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  return (
    <>
      <AuthenticatedHeader
        locale={locale}
        onLocaleChange={setLocale}
        userRole={userRole}
      />
      {children}
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { ErrorIcon } from "@/components/ui/icons";
import { getTranslations, type Locale } from "@/i18n/translations";

type ErrorMessageProps = {
  error: string | null | undefined;
  locale?: Locale;
};

export function ErrorMessage({ error, locale = "vi" }: ErrorMessageProps) {
  const [visible, setVisible] = useState(!!error);
  const t = getTranslations(locale);

  useEffect(() => {
    if (!error) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 10000);
    return () => clearTimeout(timer);
  }, [error]);

  if (!error || !visible) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      onClick={() => setVisible(false)}
      className="max-w-[480px] py-3 px-4 bg-red-500/10 border border-red-500 rounded-lg
        flex items-center gap-2 text-sm font-medium text-red-500 cursor-pointer
        font-[family-name:var(--font-montserrat)]"
    >
      <ErrorIcon className="shrink-0" />
      <span>{t["error.loginFailed"]}</span>
    </div>
  );
}

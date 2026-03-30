"use client";

import { useState } from "react";
import { createClient } from "@/libs/supabase/client";
import { GoogleIcon, LoadingSpinner } from "@/components/ui/icons";
import { getTranslations, type Locale } from "@/i18n/translations";

type LoginButtonProps = {
  disabled?: boolean;
  locale?: Locale;
};

export function LoginButton({ disabled, locale = "vi" }: LoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const t = getTranslations(locale);

  async function handleLogin() {
    if (isLoading || disabled) return;

    setIsLoading(true);
    const supabase = createClient();

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
  }

  return (
    <button
      onClick={handleLogin}
      disabled={disabled}
      aria-label="Login with Google"
      aria-busy={isLoading}
      className="flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg min-w-[305px] h-[60px]
        font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-[#00101A]
        transition-all duration-150 ease-in-out cursor-pointer
        hover:bg-[#FFE07A] hover:shadow-[0_4px_12px_rgba(255,234,158,0.3)] hover:-translate-y-px
        active:bg-[#FFD54F] active:translate-y-0
        focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        max-md:w-full max-md:h-[52px] max-md:text-[18px] max-md:min-w-0"
      style={isLoading ? { opacity: 0.7, cursor: "wait" } : undefined}
    >
      <span>{t["login.button"]}</span>
      {isLoading ? <LoadingSpinner /> : <GoogleIcon />}
    </button>
  );
}

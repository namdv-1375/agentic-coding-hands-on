import Image from "next/image";
import { LoginButton } from "@/components/login/login-button";
import { ErrorMessage } from "@/components/login/error-message";
import { getTranslations, type Locale } from "@/i18n/translations";

type LoginHeroProps = {
  error?: string | null;
  locale?: Locale;
};

export function LoginHero({ error, locale = "vi" }: LoginHeroProps) {
  const t = getTranslations(locale);
  const [line1, line2] = t["hero.title"].split("\n");
  return (
    <section
      className="relative z-10 px-36 py-24 mt-[88px] flex flex-col gap-20
        max-md:px-4 max-md:py-6 max-md:mt-16 max-md:gap-10
        max-lg:px-12 max-lg:py-12 max-lg:gap-15"
    >
      <Image
        src="/images/root-further.png"
        alt="ROOT FURTHER - Sun Annual Awards 2025"
        width={451}
        height={200}
        className="w-[451px] h-auto max-md:w-[280px] max-lg:w-[360px]"
      />

      <div className="flex flex-col gap-6 pl-4 max-md:pl-0">
        <p
          className="max-w-[480px] text-xl font-bold leading-10 text-white tracking-wide
            font-[family-name:var(--font-montserrat)]
            max-md:text-base max-md:leading-7 max-md:max-w-full
            max-lg:text-[18px]"
        >
          {line1}
          <br />
          {line2}
        </p>

        <ErrorMessage error={error} locale={locale} />
        <LoginButton locale={locale} />
      </div>
    </section>
  );
}

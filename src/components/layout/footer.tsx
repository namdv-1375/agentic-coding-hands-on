import { getTranslations, type Locale } from "@/i18n/translations";

type FooterProps = {
  locale?: Locale;
};

export function Footer({ locale = "vi" }: FooterProps) {
  const t = getTranslations(locale);

  return (
    <footer
      className="w-full border-t border-[#2E3940] py-10 px-[90px]
        flex items-center justify-center
        max-md:py-6 max-md:px-4
        max-lg:py-8 max-lg:px-12"
    >
      <p
        className="text-base font-bold text-white
          font-[family-name:var(--font-montserrat-alternates)]
          max-md:text-sm"
      >
        {t["footer.copyright"]}
      </p>
    </footer>
  );
}

import { getTranslations, type Locale } from "@/i18n/translations";

type SectionTitleProps = {
  locale: Locale;
};

export function SectionTitle({ locale }: SectionTitleProps) {
  const t = getTranslations(locale);

  return (
    <div className="w-full max-w-[1152px] flex flex-col gap-4">
      <p
        className="text-2xl font-bold leading-8 text-white text-center
          font-[family-name:var(--font-montserrat)]
          max-md:text-lg max-md:leading-7"
      >
        {t["awards.caption"]}
      </p>
      <div className="h-px bg-[#2E3940]" />
      <h1
        className="text-[57px] font-bold leading-[64px] tracking-[-0.25px] text-[#FFEA9E]
          font-[family-name:var(--font-montserrat)]
          max-md:text-[32px] max-md:leading-10
          max-lg:text-[44px] max-lg:leading-[52px]"
      >
        {t["awards.pageTitle"]}
      </h1>
    </div>
  );
}

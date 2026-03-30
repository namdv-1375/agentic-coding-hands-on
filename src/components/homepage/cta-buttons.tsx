import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { getTranslations, type Locale } from "@/i18n/translations";

type CTAButtonsProps = {
  locale: Locale;
};

export function CTAButtons({ locale }: CTAButtonsProps) {
  const t = getTranslations(locale);

  return (
    <div className="flex gap-6 max-md:flex-col max-md:w-full">
      <Link
        href="/awards-information"
        className="inline-flex items-center justify-center gap-2
          min-w-[276px] h-[60px] px-6 py-4
          bg-[#FFEA9E] rounded-lg
          text-[22px] font-bold leading-7 text-[#00101A]
          font-[family-name:var(--font-montserrat)]
          transition-all duration-150 ease-in-out
          hover:bg-[#FFD54F] hover:shadow-[0_4px_12px_rgba(255,234,158,0.3)]
          active:bg-[#FFC107] active:translate-y-px
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]
          max-md:min-w-0 max-md:w-full"
      >
        {t["cta.aboutAwards"]}
        <ArrowUpRightIcon className="w-6 h-6" />
      </Link>

      <Link
        href="/sun-kudos"
        className="inline-flex items-center justify-center gap-2
          min-w-[276px] h-[60px] px-6 py-4
          bg-transparent border border-white rounded-lg
          text-[22px] font-bold leading-7 text-white
          font-[family-name:var(--font-montserrat)]
          transition-all duration-150 ease-in-out
          hover:bg-[#FFEA9E] hover:text-[#00101A] hover:border-[#FFEA9E]
          active:bg-[#FFD54F] active:translate-y-px
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]
          max-md:min-w-0 max-md:w-full"
      >
        {t["cta.aboutKudos"]}
        <ArrowUpRightIcon className="w-6 h-6" />
      </Link>
    </div>
  );
}

import Link from "next/link";
import { getTranslations, type Locale } from "@/i18n/translations";

type KudosSectionProps = {
  locale: Locale;
};

export function KudosSection({ locale }: KudosSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="w-full max-w-[1224px] min-h-[500px] rounded-2xl bg-[#0B1820] flex p-12 max-md:flex-col max-md:p-4">
      {/* Left: content */}
      <div className="flex-1 flex flex-col gap-4">
        <p className="text-base font-normal leading-8 text-white font-[family-name:var(--font-montserrat)]">
          {t["kudos.label"]}
        </p>
        <p className="text-xs font-bold leading-4 tracking-[1px] uppercase text-white font-[family-name:var(--font-montserrat)]">
          {t["kudos.subtitle"]}
        </p>
        <h2 className="text-[40px] font-bold leading-[64px] text-[#FFEA9E] font-[family-name:var(--font-montserrat-alternates)]">
          {t["kudos.title"]}
        </h2>
        <p className="text-sm font-normal leading-6 text-white font-[family-name:var(--font-montserrat)]">
          {t["kudos.description"]}
        </p>
        <Link
          href="/sun-kudos"
          className="inline-flex items-center justify-center
            w-[127px] h-14 mt-4
            bg-[#FFEA9E] rounded text-base font-bold text-[#00101A]
            font-[family-name:var(--font-montserrat)]
            transition-colors duration-150 ease-in-out
            hover:bg-[#FFD54F]
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]"
        >
          {t["kudos.detail"]}
        </Link>
      </div>

      {/* Right: KUDOS watermark */}
      <div className="flex-1 flex items-center justify-center">
        <span
          className="text-[56px] font-bold leading-[67px] text-[#DBD1C1]
            font-[family-name:var(--font-montserrat)]
            select-none"
          aria-hidden="true"
        >
          KUDOS
        </span>
      </div>
    </section>
  );
}

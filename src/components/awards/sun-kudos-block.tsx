import Link from "next/link";
import { getTranslations, type Locale } from "@/i18n/translations";
import { ArrowRightIcon } from "@/components/ui/icons";

type SunKudosBlockProps = {
  locale: Locale;
};

export function SunKudosBlock({ locale }: SunKudosBlockProps) {
  const t = getTranslations(locale);

  return (
    <section className="w-full max-w-[1152px] h-[500px] rounded-2xl bg-[#0F0F0F] flex items-center justify-center px-12 max-md:flex-col max-md:h-auto max-md:py-10 max-md:px-6 max-md:gap-8">
      {/* Left content */}
      <div className="w-full max-w-[470px] flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p
            className="text-sm font-bold leading-5 tracking-[0.1px] text-white
              font-[family-name:var(--font-montserrat)]"
          >
            {t["kudos.subtitle"]}
          </p>
          <p
            className="text-2xl font-bold leading-8 text-white
              font-[family-name:var(--font-montserrat)]"
          >
            {t["kudos.label"]}
          </p>
          <h2
            className="text-[57px] font-bold leading-[64px] tracking-[-0.25px] text-[#FFEA9E]
              font-[family-name:var(--font-montserrat)]
              max-md:text-[32px] max-md:leading-10"
          >
            {t["kudos.title"]}
          </h2>
        </div>
        <p
          className="text-base font-bold leading-6 tracking-[0.5px] text-white
            font-[family-name:var(--font-montserrat)]"
        >
          {t["kudos.description"]}
        </p>
        <Link
          href="/sun-kudos"
          className="inline-flex items-center justify-center gap-2
            w-[127px] h-14 px-4
            bg-[#FFEA9E] rounded text-base font-bold text-[#00101A]
            font-[family-name:var(--font-montserrat)]
            transition-all duration-150 ease-in-out
            hover:bg-[#FAE287] hover:-translate-y-px hover:shadow-[0_2px_8px_rgba(250,226,135,0.3)]
            active:bg-[#E8D48C] active:translate-y-0
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]"
        >
          {t["kudos.detail"]}
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      {/* Right KUDOS watermark */}
      <div className="flex-1 flex items-center justify-end max-md:order-first max-md:justify-center">
        <span
          className="text-[96px] font-normal leading-6 tracking-[-0.13em] text-[#DBD1C1]
            font-[family-name:var(--font-montserrat)]
            select-none max-md:text-[56px]"
          aria-hidden="true"
        >
          KUDOS
        </span>
      </div>
    </section>
  );
}

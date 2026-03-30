import { getTranslations, type Locale } from "@/i18n/translations";

type EventInfoProps = {
  locale: Locale;
};

export function EventInfo({ locale }: EventInfoProps) {
  const t = getTranslations(locale);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="text-base font-normal leading-6 text-white font-[family-name:var(--font-montserrat)]">
          {t["event.time"]}
        </span>
        <span className="text-xl font-bold leading-8 text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
          {t["event.dateValue"]}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-base font-normal leading-6 text-white font-[family-name:var(--font-montserrat)]">
          {t["event.location"]}
        </span>
        <span className="text-xl font-bold leading-8 text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
          {t["event.locationValue"]}
        </span>
      </div>
      <p className="text-base font-normal leading-6 text-white font-[family-name:var(--font-montserrat)]">
        {t["event.livestream"]}
      </p>
    </div>
  );
}

import { getTranslations, type Locale } from "@/i18n/translations";
import type { AwardPrize } from "@/types/awards";

type AwardPrizeSectionProps = {
  quantity: number;
  quantityUnit: string;
  prizes: AwardPrize[];
  locale: Locale;
};

export function AwardPrizeSection({
  quantity,
  quantityUnit,
  prizes,
  locale,
}: AwardPrizeSectionProps) {
  const t = getTranslations(locale);
  const formattedQuantity = String(quantity).padStart(2, "0");

  return (
    <div className="flex flex-col gap-8">
      {/* Quantity row */}
      <div className="flex flex-col gap-2">
        <p
          className="text-2xl font-bold leading-8 text-[#FFEA9E]
            font-[family-name:var(--font-montserrat)]"
        >
          {t["awards.quantityLabel"]}
        </p>
        <div className="flex items-baseline gap-2">
          <span
            className="text-4xl font-bold leading-[44px] text-[#FFEA9E]
              font-[family-name:var(--font-montserrat)]"
          >
            {formattedQuantity}
          </span>
          <span
            className="text-sm font-bold leading-5 tracking-[0.25px] text-white
              font-[family-name:var(--font-montserrat)] whitespace-pre-line"
          >
            {quantityUnit}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#2E3940]" />

      {/* Prize value rows */}
      {prizes.map((prize, index) => (
        <div key={prize.amount}>
          {index > 0 && (
            <div className="flex items-center gap-2 my-4">
              <div className="flex-1 h-px bg-[#2E3940]" />
              <span
                className="text-sm font-bold leading-5 text-white
                  font-[family-name:var(--font-montserrat)]"
              >
                {t["awards.orSeparator"]}
              </span>
              <div className="flex-1 h-px bg-[#2E3940]" />
            </div>
          )}
          <div className="flex flex-col gap-1">
            <p
              className="text-2xl font-bold leading-8 text-[#FFEA9E]
                font-[family-name:var(--font-montserrat)]"
            >
              {t["awards.valueLabel"]}
            </p>
            <p
              className="text-2xl font-bold leading-8 text-[#FFEA9E]
                font-[family-name:var(--font-montserrat)]"
            >
              {prize.amount}
            </p>
            {prize.label && (
              <p
                className="text-base font-bold leading-6 tracking-[0.15px] text-white
                  font-[family-name:var(--font-montserrat)]"
              >
                {prize.label}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

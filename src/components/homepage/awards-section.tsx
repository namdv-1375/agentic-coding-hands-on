import { AwardCard } from "@/components/homepage/award-card";
import { AWARD_CATEGORIES } from "@/components/homepage/awards-data";
import { getTranslations, type Locale } from "@/i18n/translations";

type AwardsSectionProps = {
  locale: Locale;
};

export function AwardsSection({ locale }: AwardsSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="w-full max-w-[1224px] flex flex-col gap-20">
      {/* Section header */}
      <div className="flex flex-col gap-4">
        <p className="text-base font-normal leading-8 text-white font-[family-name:var(--font-montserrat)]">
          {t["awards.caption"]}
        </p>
        <div className="h-px bg-[#2E3940]" />
        <h2 className="text-[40px] font-bold leading-[64px] text-[#FFEA9E] font-[family-name:var(--font-montserrat-alternates)]">
          {t["awards.title"]}
        </h2>
      </div>

      {/* Awards grid */}
      <div
        className="grid grid-cols-3 gap-6
          max-md:grid-cols-2 max-md:gap-4
          max-lg:grid-cols-2 max-lg:gap-5"
      >
        {AWARD_CATEGORIES.map((award) => (
          <AwardCard
            key={award.slug}
            award={award}
            detailLabel={t["awards.detail"]}
          />
        ))}
      </div>
    </section>
  );
}

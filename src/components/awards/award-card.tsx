import type { AwardCategoryDetail } from "@/types/awards";
import type { Locale } from "@/i18n/translations";
import { AwardImage } from "./award-image";
import { AwardContent } from "./award-content";
import { AwardPrizeSection } from "./award-prize-section";

type AwardCardProps = {
  award: AwardCategoryDetail;
  locale: Locale;
};

export function AwardCard({ award, locale }: AwardCardProps) {
  return (
    <section
      id={award.slug}
      aria-labelledby={`award-title-${award.slug}`}
      className="flex flex-row gap-10
        max-md:flex-col max-md:gap-6 max-md:items-center"
    >
      <AwardImage imageUrl={award.imageUrl} alt={award.name} />
      <AwardContent
        title={award.name}
        titleId={`award-title-${award.slug}`}
        description={award.fullDescription}
      >
        <AwardPrizeSection
          quantity={award.quantity}
          quantityUnit={award.quantityUnit}
          prizes={award.prizes}
          locale={locale}
        />
      </AwardContent>
    </section>
  );
}

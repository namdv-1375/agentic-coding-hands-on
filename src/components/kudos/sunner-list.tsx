import type { RecentGiftRecipient } from "@/types/kudos";
import { SunnerListItem } from "./sunner-list-item";

type SunnerListProps = {
  sunners: RecentGiftRecipient[];
};

export function SunnerList({ sunners }: SunnerListProps) {
  if (sunners.length === 0) return null;

  return (
    <div className="border border-[#998C5F] bg-[#00070C] p-6 pr-4 flex flex-col gap-2.5">
      <h3 className="text-base font-bold text-[#FFEA9E] uppercase font-[family-name:var(--font-montserrat)]">
        10 SUNNER NHAN QUA MOI NHAT
      </h3>
      <div className="flex flex-col gap-1">
        {sunners.map((sunner) => (
          <SunnerListItem key={sunner.user_id} sunner={sunner} />
        ))}
      </div>
    </div>
  );
}

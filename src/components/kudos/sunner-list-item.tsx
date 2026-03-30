import type { RecentGiftRecipient } from "@/types/kudos";
import { Avatar } from "./avatar";

type SunnerListItemProps = {
  sunner: RecentGiftRecipient;
};

export function SunnerListItem({ sunner }: SunnerListItemProps) {
  return (
    <div
      className="
        flex items-center gap-2 h-16
        cursor-pointer rounded
        hover:bg-[rgba(255,234,158,0.05)]
        focus-within:outline-2 focus-within:outline-[#FFEA9E] focus-within:outline-offset-[-2px]
        transition-colors
      "
      role="button"
      tabIndex={0}
    >
      <Avatar
        src={sunner.avatar_url}
        name={sunner.full_name}
        size={64}
      />
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-base font-bold text-white truncate font-[family-name:var(--font-montserrat)]">
          {sunner.full_name}
        </span>
        <span className="text-sm font-medium text-[#999] truncate font-[family-name:var(--font-montserrat)]">
          {sunner.gift_description}
        </span>
      </div>
    </div>
  );
}

import type { UserKudosStats, RecentGiftRecipient } from "@/types/kudos";
import { StatsBox } from "./stats-box";
import { SunnerList } from "./sunner-list";

type SidebarProps = {
  stats: UserKudosStats;
  recentGifts: RecentGiftRecipient[];
};

export function Sidebar({ stats, recentGifts }: SidebarProps) {
  return (
    <aside
      className="
        w-full lg:w-[422px]
        flex flex-col gap-6
        lg:sticky lg:top-24
        lg:self-start
      "
    >
      <StatsBox stats={stats} />
      <SunnerList sunners={recentGifts} />
    </aside>
  );
}

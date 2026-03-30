import type { KudosWithDetails, UserKudosStats, RecentGiftRecipient } from "@/types/kudos";
import { SectionTitle } from "./section-title";
import { KudosFeed } from "./kudos-feed";
import { Sidebar } from "./sidebar";

type AllKudosSectionProps = {
  kudos: KudosWithDetails[];
  stats: UserKudosStats;
  recentGifts: RecentGiftRecipient[];
};

export function AllKudosSection({
  kudos,
  stats,
  recentGifts,
}: AllKudosSectionProps) {
  return (
    <section className="w-full flex flex-col gap-10">
      <div className="px-4 md:px-12 lg:px-[144px]">
        <SectionTitle subtitle="Sun* Annual Awards 2025">ALL KUDOS</SectionTitle>
      </div>

      <div
        className="
          px-4 md:px-12 lg:px-[144px]
          flex flex-col lg:flex-row
          gap-10 lg:gap-[80px]
          justify-between
        "
      >
        <KudosFeed initialKudos={kudos} />
        <Sidebar stats={stats} recentGifts={recentGifts} />
      </div>
    </section>
  );
}

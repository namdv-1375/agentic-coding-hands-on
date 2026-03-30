import { SectionTitle } from "./section-title";
import { SpotlightBoard } from "./spotlight-board";
import { SpotlightActivityFeed } from "./spotlight-activity-feed";
import type { SpotlightEntry } from "@/types/kudos";

type SpotlightSectionProps = {
  entries: SpotlightEntry[];
};

export function SpotlightSection({ entries }: SpotlightSectionProps) {
  const totalKudos = entries.reduce(
    (sum, entry) => sum + entry.kudos_count,
    0,
  );

  return (
    <section className="w-full bg-[#00101A]" aria-label="Spotlight Board">
      <div className="px-4 md:px-12 lg:px-[144px] flex flex-col gap-10">
        <SectionTitle subtitle="Sun* Annual Awards 2025">SPOTLIGHT BOARD</SectionTitle>

        <div className="relative mx-auto w-full lg:w-[1157px]">
          <SpotlightBoard
            entries={entries}
            totalKudos={totalKudos}
          />
          {/* Activity feed overlaid at bottom-left inside the board */}
          <div className="absolute bottom-4 left-4 z-10">
            <SpotlightActivityFeed />
          </div>
        </div>
      </div>
    </section>
  );
}

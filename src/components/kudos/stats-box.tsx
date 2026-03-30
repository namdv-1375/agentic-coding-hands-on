import type { UserKudosStats } from "@/types/kudos";
import { StatRow } from "./stat-row";
import { SecretBoxButton } from "./secret-box-button";

type StatsBoxProps = {
  stats: UserKudosStats;
  onSecretBoxOpened?: (reward: string) => void;
};

export function StatsBox({ stats, onSecretBoxOpened }: StatsBoxProps) {
  return (
    <div className="border border-[#998C5F] bg-[#00070C] p-4 md:p-6 flex flex-col gap-2.5">
      <dl className="flex flex-col gap-2.5">
        <StatRow label="So Kudos ban nhan duoc:" value={stats.kudos_received} />
        <StatRow label="So Kudos ban da gui:" value={stats.kudos_sent} />
        <StatRow label="So tim ban nhan duoc:" value={stats.hearts_received} />

        {/* Divider */}
        <div className="border-t border-[#998C5F] my-1" />

        <StatRow
          label="So Secret Box ban da mo:"
          value={stats.secret_boxes_opened}
        />
        <StatRow
          label="So Secret Box chua mo:"
          value={stats.secret_boxes_remaining}
        />
      </dl>

      {/* Secret Box CTA */}
      <SecretBoxButton
        remaining={stats.secret_boxes_remaining}
        onBoxOpened={onSecretBoxOpened}
      />
    </div>
  );
}

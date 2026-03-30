import type { KudosUserProfile } from "@/types/kudos";
import { Avatar } from "./avatar";

type KudoUserInfoProps = {
  user: KudosUserProfile;
  compact?: boolean;
};

function StarIndicator({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="text-[#FFEA9E] text-xs" aria-label={`${count} stars`}>
      {"★".repeat(Math.min(count, 5))}
    </span>
  );
}

export function KudoUserInfo({ user, compact = false }: KudoUserInfoProps) {
  return (
    <div className="flex flex-col items-center gap-2 min-w-0">
      <Avatar src={user.avatar_url} name={user.full_name} size={64} />
      <div className="flex flex-col items-center gap-0.5 min-w-0">
        <span
          className={`font-bold text-[#00101A] text-center truncate max-w-full font-[family-name:var(--font-montserrat)] ${
            compact ? "text-sm" : "text-base"
          }`}
        >
          {user.full_name}
        </span>
        <div className="flex items-center gap-1.5">
          {user.badge && (
            <span className="text-xs font-bold text-[#00101A]/60 font-[family-name:var(--font-montserrat)]">
              {user.badge}
            </span>
          )}
          {user.title && (
            <span className="text-xs font-medium text-[#00101A]/60 font-[family-name:var(--font-montserrat)]">
              {user.title}
            </span>
          )}
          <StarIndicator count={user.star_count} />
        </div>
      </div>
    </div>
  );
}

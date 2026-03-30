import type { KudosWithDetails } from "@/types/kudos";
import { extractPlainText } from "@/utils/tiptap";
import { KudoUserInfo } from "./kudo-user-info";
import { KudoHashtags } from "./kudo-hashtags";
import { KudoImageGallery } from "./kudo-image-gallery";
import { HeartButton } from "./heart-button";
import { CopyLinkButton } from "./copy-link-button";

type KudoPostCardProps = {
  kudos: KudosWithDetails;
  currentUserId?: string;
};

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="#00101A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.333 8h9.334M8.667 3.333 13 8l-4.333 4.667" />
    </svg>
  );
}

function formatTimestamp(dateStr: string): string {
  const d = new Date(dateStr);
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const day = d.getDate().toString().padStart(2, "0");
  const year = d.getFullYear();
  return `${hh}:${mm} - ${month}/${day}/${year}`;
}

export function KudoPostCard({ kudos, currentUserId }: KudoPostCardProps) {
  return (
    <article
      className="
        w-full lg:w-[680px]
        bg-[#FFF8E1] rounded-3xl
        px-4 pt-6 pb-3 md:px-8 md:pt-8 md:pb-4 lg:px-10 lg:pt-10 lg:pb-4
        flex flex-col gap-4
      "
    >
      {/* Sender -> Receiver */}
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <KudoUserInfo user={kudos.sender} />
        <ArrowIcon />
        <KudoUserInfo user={kudos.receiver} />
      </div>

      {/* Category + Time */}
      <div className="flex items-center gap-3 flex-wrap">
        {kudos.category && (
          <span className="text-sm font-bold text-[#00101A] uppercase tracking-[0.5px] font-[family-name:var(--font-montserrat)]">
            {kudos.category}
          </span>
        )}
        <span className="text-sm font-medium text-[#00101A]/60 font-[family-name:var(--font-montserrat)]">
          {formatTimestamp(kudos.created_at)}
        </span>
      </div>

      {/* Message */}
      <p className="text-xl font-bold leading-8 text-[#00101A] line-clamp-5 text-justify font-[family-name:var(--font-montserrat)]">
        {extractPlainText(kudos.content)}
      </p>

      {/* Images */}
      {kudos.images.length > 0 && (
        <KudoImageGallery images={kudos.images} />
      )}

      {/* Hashtags */}
      {kudos.hashtags.length > 0 && (
        <KudoHashtags hashtags={kudos.hashtags} maxVisible={5} />
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between mt-auto pt-2">
        <HeartButton
          kudosId={kudos.id}
          initialCount={kudos.heart_count}
          initialHearted={kudos.is_hearted}
          isOwnKudos={currentUserId === kudos.sender.id}
          variant="feed"
        />
        <CopyLinkButton kudosId={kudos.id} />
      </div>
    </article>
  );
}

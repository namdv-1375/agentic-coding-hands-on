"use client";

import { useState } from "react";
import type { KudosWithDetails } from "@/types/kudos";
import { extractPlainText } from "@/utils/tiptap";
import { KudoUserInfo } from "./kudo-user-info";
import { KudoHashtags } from "./kudo-hashtags";
import { HeartButton } from "./heart-button";
import { CopyLinkButton } from "./copy-link-button";
import { KudosDetailDialog } from "./kudos-detail-dialog";

type HighlightKudoCardProps = {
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

export function HighlightKudoCard({
  kudos,
  currentUserId,
}: HighlightKudoCardProps) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <article
        className="
          w-[528px] max-md:w-full
          border-4 border-[#FFEA9E] bg-[#FFF8E1]
          p-6 pb-4 flex flex-col gap-4
          max-md:p-4
        "
      >
        {/* Sender -> Receiver */}
        <div className="flex items-center justify-center gap-4">
          <KudoUserInfo user={kudos.sender} compact />
          <ArrowIcon />
          <KudoUserInfo user={kudos.receiver} compact />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#00101A]/60 font-[family-name:var(--font-montserrat)]">
              {formatTimestamp(kudos.created_at)}
            </span>
            {kudos.category && (
              <span className="text-sm font-bold text-[#00101A] uppercase tracking-[0.5px] font-[family-name:var(--font-montserrat)]">
                {kudos.category}
              </span>
            )}
          </div>
          <p className="text-xl font-bold leading-8 text-[#00101A] line-clamp-3 font-[family-name:var(--font-montserrat)]">
            {extractPlainText(kudos.content)}
          </p>
          {kudos.hashtags.length > 0 && (
            <KudoHashtags hashtags={kudos.hashtags} maxVisible={5} />
          )}
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <HeartButton
            kudosId={kudos.id}
            initialCount={kudos.heart_count}
            initialHearted={kudos.is_hearted}
            isOwnKudos={currentUserId === kudos.sender.id}
            variant="highlight"
          />
          <div className="flex items-center gap-2">
            <CopyLinkButton kudosId={kudos.id} />
            <button
              type="button"
              onClick={() => setShowDetail(true)}
              className="
                flex items-center gap-1 px-4 py-4
                text-base font-bold text-[#00101A] rounded
                hover:bg-[#00101A]/5 transition-colors
                font-[family-name:var(--font-montserrat)]
              "
            >
              Xem chi tiet
            </button>
          </div>
        </div>
      </article>

      {showDetail && (
        <KudosDetailDialog
          kudosId={kudos.id}
          onClose={() => setShowDetail(false)}
          initialData={kudos}
          currentUserId={currentUserId}
        />
      )}
    </>
  );
}

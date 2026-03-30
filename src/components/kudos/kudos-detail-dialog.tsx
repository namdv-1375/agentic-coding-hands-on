"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import type { KudosWithDetails } from "@/types/kudos";
import { extractPlainText } from "@/utils/tiptap";
import { KudoUserInfo } from "./kudo-user-info";
import { KudoHashtags } from "./kudo-hashtags";
import { HeartButton } from "./heart-button";
import { CopyLinkButton } from "./copy-link-button";

type KudosDetailDialogProps = {
  kudosId: string;
  onClose: () => void;
  /** Optional pre-loaded data to avoid fetch */
  initialData?: KudosWithDetails;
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

export function KudosDetailDialog({
  kudosId,
  onClose,
  initialData,
  currentUserId,
}: KudosDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [kudos, setKudos] = useState<KudosWithDetails | null>(
    initialData ?? null,
  );
  const [isLoading, setIsLoading] = useState(!initialData);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    dialogRef.current?.showModal();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

  // Fetch kudos detail if not pre-loaded
  useEffect(() => {
    if (initialData) return;

    async function fetchDetail() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/kudos/${kudosId}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = (await res.json()) as KudosWithDetails;
        setKudos(data);
      } catch {
        // Keep null — show error state
      } finally {
        setIsLoading(false);
      }
    }
    fetchDetail();
  }, [kudosId, initialData]);

  const handleClose = useCallback(() => {
    dialogRef.current?.close();
    onClose();
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleClose}
      className="
        fixed inset-0 z-[60]
        w-full max-w-[640px] max-h-[90vh]
        bg-[#FFF8E1] rounded-3xl
        p-0 overflow-hidden
        backdrop:bg-black/60
        font-[family-name:var(--font-montserrat)]
      "
    >
      {/* Close button */}
      <button
        type="button"
        onClick={handleClose}
        aria-label="Dong"
        className="
          absolute top-4 right-4 z-10
          w-8 h-8 rounded-full
          bg-[#00101A]/10 hover:bg-[#00101A]/20
          flex items-center justify-center
          transition-colors
        "
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="#00101A"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M3 3l8 8M11 3l-8 8" />
        </svg>
      </button>

      <div className="overflow-y-auto max-h-[90vh] p-8 md:p-10 flex flex-col gap-4">
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-2 border-[#FFEA9E] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!isLoading && !kudos && (
          <div className="text-center py-16">
            <p className="text-lg font-bold text-[#00101A]/60">
              Khong the tai kudos. Vui long thu lai.
            </p>
          </div>
        )}

        {kudos && (
          <>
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

            {/* Full message — no truncation */}
            <p className="text-xl font-bold leading-8 text-[#00101A] text-justify font-[family-name:var(--font-montserrat)]">
              {extractPlainText(kudos.content)}
            </p>

            {/* Images — larger */}
            {kudos.images.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {kudos.images.map((url, i) => (
                  <div
                    key={url}
                    className="relative w-full sm:w-[calc(50%-6px)] aspect-video rounded-lg overflow-hidden"
                  >
                    <Image
                      src={url}
                      alt={`Kudos image ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 280px"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Full hashtag list */}
            {kudos.hashtags.length > 0 && (
              <KudoHashtags
                hashtags={kudos.hashtags}
                maxVisible={kudos.hashtags.length}
              />
            )}

            {/* Action bar */}
            <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#00101A]/10">
              <HeartButton
                kudosId={kudos.id}
                initialCount={kudos.heart_count}
                initialHearted={kudos.is_hearted}
                isOwnKudos={currentUserId === kudos.sender.id}
              />
              <CopyLinkButton kudosId={kudos.id} />
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

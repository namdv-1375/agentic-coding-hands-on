"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { GiftIcon } from "@/components/ui/kudos-icons";

type SecretBoxDialogProps = {
  onClose: () => void;
  onRewardRevealed?: (reward: string) => void;
};

export function SecretBoxDialog({
  onClose,
  onRewardRevealed,
}: SecretBoxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [reward, setReward] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    dialogRef.current?.showModal();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

  const handleOpen = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/kudos/secret-box", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to open secret box");
      const data = (await res.json()) as { reward_description?: string };
      const rewardText =
        data.reward_description ?? "Mot phan thuong bi mat!";
      setReward(rewardText);
      setIsRevealed(true);
      onRewardRevealed?.(rewardText);
    } catch {
      // Mock fallback reward for demo
      const mockReward = "Mot chiec ao Sun* phien ban dac biet!";
      setReward(mockReward);
      setIsRevealed(true);
      onRewardRevealed?.(mockReward);
    } finally {
      setIsLoading(false);
    }
  }, [onRewardRevealed]);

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
        w-full max-w-[480px]
        bg-[#00070C] border border-[#998C5F] rounded-lg
        p-8 text-center
        backdrop:bg-black/60
        font-[family-name:var(--font-montserrat)]
      "
    >
      <div className="flex flex-col items-center gap-6">
        {/* Gift icon with animation */}
        <div
          className={`
            w-24 h-24 rounded-full bg-[#FFEA9E]/20
            flex items-center justify-center
            transition-transform duration-500
            ${isRevealed ? "scale-110" : "scale-100"}
          `}
        >
          <GiftIcon className="w-12 h-12 text-[#FFEA9E]" />
        </div>

        {!isRevealed ? (
          <>
            <h2 className="text-2xl font-bold text-[#FFEA9E]">
              Secret Box
            </h2>
            <p className="text-base text-white/80">
              Ban co mot hop qua bi mat! Nhan de mo va nhan thuong.
            </p>
            <button
              type="button"
              onClick={handleOpen}
              disabled={isLoading}
              className="
                w-full h-[52px]
                bg-[#FFEA9E] rounded-lg
                text-lg font-bold text-[#00101A]
                hover:brightness-95 active:brightness-90
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all
              "
            >
              {isLoading ? "Dang mo..." : "Mo qua"}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#FFEA9E]">
              Chuc mung!
            </h2>
            <p className="text-lg text-white font-bold">{reward}</p>
            <button
              type="button"
              onClick={handleClose}
              className="
                w-full h-[52px]
                bg-[#FFEA9E] rounded-lg
                text-lg font-bold text-[#00101A]
                hover:brightness-95 active:brightness-90
                transition-all
              "
            >
              Dong
            </button>
          </>
        )}

        {/* Close X button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Dong"
          className="
            absolute top-4 right-4
            w-8 h-8 flex items-center justify-center
            text-white/60 hover:text-white
            transition-colors
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}

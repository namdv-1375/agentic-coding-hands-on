"use client";

import { useState, useCallback } from "react";
import { GiftIcon } from "@/components/ui/kudos-icons";
import { SecretBoxDialog } from "./secret-box-dialog";

type SecretBoxButtonProps = {
  remaining: number;
  onBoxOpened?: (reward: string) => void;
};

export function SecretBoxButton({
  remaining,
  onBoxOpened,
}: SecretBoxButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentRemaining, setCurrentRemaining] = useState(remaining);

  const handleClick = useCallback(() => {
    if (currentRemaining <= 0) return;
    setIsDialogOpen(true);
  }, [currentRemaining]);

  const handleRewardRevealed = useCallback(
    (reward: string) => {
      setCurrentRemaining((prev) => Math.max(0, prev - 1));
      onBoxOpened?.(reward);
    },
    [onBoxOpened],
  );

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={currentRemaining <= 0}
        className="
          w-full h-[60px] mt-2
          bg-[#FFEA9E] rounded-lg
          flex items-center justify-center gap-2
          text-[22px] leading-[28px] font-bold text-[#00101A]
          font-[family-name:var(--font-montserrat)]
          hover:brightness-95 active:brightness-90
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all
        "
      >
        Mo Secret Box
        <GiftIcon className="w-5 h-5 text-[#00101A]" />
      </button>

      {isDialogOpen && (
        <SecretBoxDialog
          onClose={() => setIsDialogOpen(false)}
          onRewardRevealed={handleRewardRevealed}
        />
      )}
    </>
  );
}

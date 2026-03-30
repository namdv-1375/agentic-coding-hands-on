"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { HeartIcon, HeartFilledIcon } from "@/components/ui/kudos-icons";
import { Toast } from "./toast";

type HeartButtonProps = {
  kudosId: string;
  initialCount: number;
  initialHearted: boolean;
  /** If the current user is the sender, heart is disabled */
  isOwnKudos?: boolean;
  /** Variant for different card contexts */
  variant?: "highlight" | "feed";
};

function formatHeartCount(count: number): string {
  return new Intl.NumberFormat("vi-VN").format(count);
}

export function HeartButton({
  kudosId,
  initialCount,
  initialHearted,
  isOwnKudos = false,
}: HeartButtonProps) {
  const [isHearted, setIsHearted] = useState(initialHearted);
  const [count, setCount] = useState(initialCount);
  const [isAnimating, setIsAnimating] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<boolean | null>(null);

  const sendToggle = useCallback(
    async (newHearted: boolean) => {
      try {
        const res = await fetch(`/api/kudos/${kudosId}/heart`, {
          method: "POST",
        });
        if (!res.ok) throw new Error("Failed to toggle heart");
        const data = (await res.json()) as { is_hearted: boolean; heart_count: number };
        setIsHearted(data.is_hearted);
        setCount(data.heart_count);
      } catch {
        // Revert optimistic update
        setIsHearted(!newHearted);
        setCount((prev) => (newHearted ? prev - 1 : prev + 1));
        setToastMessage("Khong the thuc hien. Vui long thu lai.");
        setShowToast(true);
      }
    },
    [kudosId],
  );

  const handleClick = useCallback(() => {
    if (isOwnKudos) return;

    const newHearted = !isHearted;

    // Optimistic update
    setIsHearted(newHearted);
    setCount((prev) => (newHearted ? prev + 1 : prev - 1));

    // Trigger scale animation
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);

    // Debounce API call (200ms)
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    pendingRef.current = newHearted;
    debounceRef.current = setTimeout(() => {
      if (pendingRef.current !== null) {
        sendToggle(pendingRef.current);
        pendingRef.current = null;
      }
    }, 200);
  }, [isHearted, isOwnKudos, sendToggle]);

  const iconColor = isHearted ? "text-[#FF0000]" : "text-[#999]";
  const textColor = "text-[#00101A]";

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={isOwnKudos}
        aria-pressed={isHearted}
        aria-label={`Heart this kudos (${formatHeartCount(count)} hearts)`}
        className={`
          flex items-center gap-1
          min-w-[44px] min-h-[44px]
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-transform duration-200 ease-out
          motion-reduce:transition-none
          ${isAnimating ? "scale-125" : "scale-100"}
        `}
      >
        <span
          className={`text-base font-bold font-[family-name:var(--font-montserrat)] ${textColor}`}
        >
          {formatHeartCount(count)}
        </span>
        {isHearted ? (
          <HeartFilledIcon className={`w-5 h-5 ${iconColor}`} />
        ) : (
          <HeartIcon className={`w-5 h-5 ${iconColor}`} />
        )}
      </button>

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onDismiss={() => setShowToast(false)}
      />
    </>
  );
}

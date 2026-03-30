"use client";

import { useEffect, useState } from "react";

type ToastProps = {
  message: string;
  isVisible: boolean;
  onDismiss: () => void;
  duration?: number;
};

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13.333 4L6 11.333 2.667 8"
        stroke="#4CAF50"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Toast({
  message,
  isVisible,
  onDismiss,
  duration = 3000,
}: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Trigger enter animation
      requestAnimationFrame(() => setShow(true));

      const timer = setTimeout(() => {
        setShow(false);
        // Wait for fade-out animation before dismissing
        setTimeout(onDismiss, 200);
      }, duration);

      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [isVisible, duration, onDismiss]);

  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        fixed bottom-6 right-6 z-[100]
        max-w-[360px] px-6 py-3
        bg-[#1A1A1A] border border-[#998C5F] rounded-lg
        flex items-center gap-3
        font-[family-name:var(--font-montserrat)]
        text-sm font-bold text-white leading-5
        transition-all duration-200 ease-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
      `}
    >
      <CheckIcon />
      <span>{message}</span>
    </div>
  );
}

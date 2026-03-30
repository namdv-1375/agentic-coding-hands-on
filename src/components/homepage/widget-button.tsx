"use client";

import { PencilIcon, SAAMiniIcon } from "@/components/ui/icons";

export function WidgetButton() {
  return (
    <button
      aria-label="Quick actions"
      className="fixed bottom-6 right-6 z-40
        w-[106px] h-16 px-4
        bg-[#FFEA9E] rounded-full
        flex items-center justify-center gap-2
        text-[#00101A]
        transition-transform duration-150 ease-in-out
        hover:scale-105
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]
        max-md:bottom-4 max-md:right-4"
    >
      <PencilIcon className="w-6 h-6" />
      <span className="font-bold text-[#00101A]">/</span>
      <SAAMiniIcon className="w-6 h-6" />
    </button>
  );
}

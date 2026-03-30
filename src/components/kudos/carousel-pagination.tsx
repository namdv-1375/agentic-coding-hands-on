"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/kudos-icons";

type CarouselPaginationProps = {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
};

export function CarouselPagination({
  current,
  total,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: CarouselPaginationProps) {
  return (
    <div className="flex items-center justify-center gap-8 px-4 lg:px-[144px]">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous slide"
        className="w-12 h-12 flex items-center justify-center text-white opacity-70 hover:opacity-100 focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
      >
        <ChevronLeftIcon />
      </button>
      <span className="text-base font-bold text-[#999] font-[family-name:var(--font-montserrat)]">
        {current}/{total}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next slide"
        className="w-12 h-12 flex items-center justify-center text-white opacity-70 hover:opacity-100 focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}

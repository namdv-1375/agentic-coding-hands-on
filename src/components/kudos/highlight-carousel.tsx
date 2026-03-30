"use client";

import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { KudosWithDetails } from "@/types/kudos";
import { HighlightKudoCard } from "./highlight-kudo-card";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/kudos-icons";

type HighlightCarouselProps = {
  kudos: KudosWithDetails[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function HighlightCarousel({
  kudos,
  selectedIndex,
  onSelect,
}: HighlightCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const handleSelect = () => {
      onSelect(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", handleSelect);
    return () => {
      emblaApi.off("select", handleSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    if (emblaApi.selectedScrollSnap() !== selectedIndex) {
      emblaApi.scrollTo(selectedIndex);
    }
  }, [emblaApi, selectedIndex]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") scrollPrev();
      if (e.key === "ArrowRight") scrollNext();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [scrollPrev, scrollNext]);

  if (kudos.length === 0) return null;

  const canPrev = selectedIndex > 0;
  const canNext = selectedIndex < kudos.length - 1;

  return (
    <div
      className="relative w-full"
      role="region"
      aria-label="Highlight Kudos Carousel"
      aria-roledescription="carousel"
    >
      {/* Left arrow */}
      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canPrev}
        aria-label="Previous slide"
        className="
          absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 z-10
          w-20 h-20 flex items-center justify-center
          text-white opacity-70 hover:opacity-100
          disabled:opacity-30 disabled:cursor-not-allowed
          transition-opacity
          max-md:w-12 max-md:h-12
        "
      >
        <ChevronLeftIcon />
      </button>

      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6 pl-4 lg:pl-[144px]">
          {kudos.map((kudo, index) => (
            <div
              key={kudo.id}
              className="flex-[0_0_auto]"
              role="group"
              aria-label={`Slide ${index + 1} of ${kudos.length}`}
              aria-roledescription="slide"
            >
              <HighlightKudoCard kudos={kudo} />
            </div>
          ))}
        </div>
      </div>

      {/* Right arrow */}
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canNext}
        aria-label="Next slide"
        className="
          absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-10
          w-20 h-20 flex items-center justify-center
          text-white opacity-70 hover:opacity-100
          disabled:opacity-30 disabled:cursor-not-allowed
          transition-opacity
          max-md:w-12 max-md:h-12
        "
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}

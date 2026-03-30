"use client";

import { useState, useCallback } from "react";
import type { KudosWithDetails } from "@/types/kudos";
import { SectionTitle } from "./section-title";
import { HighlightCarousel } from "./highlight-carousel";
import { CarouselPagination } from "./carousel-pagination";
import { FilterButton } from "./filter-button";
import { FilterDropdown } from "./filter-dropdown";
import { MOCK_HASHTAGS, MOCK_DEPARTMENTS } from "./mock-data";

type HighlightSectionProps = {
  kudos: KudosWithDetails[];
};

export function HighlightSection({ kudos }: HighlightSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hashtagOpen, setHashtagOpen] = useState(false);
  const [departmentOpen, setDepartmentOpen] = useState(false);
  const [hashtagFilter, setHashtagFilter] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);

  const handleSelect = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const filteredKudos = kudos.filter((k) => {
    if (hashtagFilter && !k.hashtags.includes(hashtagFilter)) return false;
    if (
      departmentFilter &&
      k.sender.department !== departmentFilter &&
      k.receiver.department !== departmentFilter
    )
      return false;
    return true;
  });

  const total = filteredKudos.length;
  const safeIndex = Math.min(selectedIndex, Math.max(total - 1, 0));

  return (
    <section className="w-full flex flex-col gap-10">
      {/* Header */}
      <div className="px-4 md:px-12 lg:px-[144px] flex flex-col gap-4">
        <SectionTitle subtitle="Sun* Annual Awards 2025">
          HIGHLIGHT KUDOS
        </SectionTitle>
        <div className="flex gap-2 relative">
          <div className="relative">
            <FilterButton
              label="Hashtag"
              isOpen={hashtagOpen}
              isActive={hashtagFilter !== null}
              onClick={() => {
                setHashtagOpen(!hashtagOpen);
                setDepartmentOpen(false);
              }}
            />
            <FilterDropdown
              options={MOCK_HASHTAGS}
              selectedValue={hashtagFilter}
              onSelect={(v) => {
                setHashtagFilter(v);
                setSelectedIndex(0);
              }}
              onClose={() => setHashtagOpen(false)}
              isOpen={hashtagOpen}
            />
          </div>
          <div className="relative">
            <FilterButton
              label="Phong ban"
              isOpen={departmentOpen}
              isActive={departmentFilter !== null}
              onClick={() => {
                setDepartmentOpen(!departmentOpen);
                setHashtagOpen(false);
              }}
            />
            <FilterDropdown
              options={MOCK_DEPARTMENTS}
              selectedValue={departmentFilter}
              onSelect={(v) => {
                setDepartmentFilter(v);
                setSelectedIndex(0);
              }}
              onClose={() => setDepartmentOpen(false)}
              isOpen={departmentOpen}
            />
          </div>
        </div>
      </div>

      {/* Carousel */}
      {total > 0 ? (
        <>
          <HighlightCarousel
            kudos={filteredKudos}
            selectedIndex={safeIndex}
            onSelect={handleSelect}
          />
          <CarouselPagination
            current={safeIndex + 1}
            total={total}
            onPrev={() => handleSelect(Math.max(safeIndex - 1, 0))}
            onNext={() => handleSelect(Math.min(safeIndex + 1, total - 1))}
            canPrev={safeIndex > 0}
            canNext={safeIndex < total - 1}
          />
        </>
      ) : (
        <div className="px-4 md:px-12 lg:px-[144px] py-16 text-center text-white/60 font-[family-name:var(--font-montserrat)]">
          Khong tim thay kudos phu hop voi bo loc
        </div>
      )}
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { PenIcon, SearchIcon } from "@/components/ui/kudos-icons";
import { SearchBar } from "./search-bar";
import { ComposeKudosDialog } from "./compose-kudos-dialog";

export function KvHero() {
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  return (
    <section className="w-full px-4 md:px-12 lg:px-[144px]">
      <div className="max-w-[1152px] mx-auto flex flex-col gap-2.5">
        {/* Hero title */}
        <h1 className="text-[24px] md:text-[30px] lg:text-[36px] leading-[32px] md:leading-[38px] lg:leading-[44px] font-bold text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
          He thong ghi nhan va cam on
        </h1>

        {/* KUDOS Logo with Sun* icon */}
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo-saa-2025.png"
            alt="Sun*"
            width={52}
            height={48}
            className="md:w-[70px] md:h-[65px] lg:w-[90px] lg:h-[83px] object-contain"
          />
          <span className="text-[80px] md:text-[110px] lg:text-[140px] leading-[0.25] font-normal text-[#DBD1C1] tracking-[-0.13em] font-[family-name:var(--font-montserrat)]">
            KUDOS
          </span>
        </div>

        {/* Action bar */}
        <div className="flex flex-col md:flex-row gap-4 mt-4 w-full">
          {/* Ghi nhan input */}
          <button
            type="button"
            onClick={() => setIsComposeOpen(true)}
            className="
              flex-1 h-[56px] md:h-[72px]
              flex items-center gap-2 px-4
              rounded-full
              border border-[#998C5F]
              bg-[rgba(255,234,158,0.1)]
              text-white text-base font-bold
              font-[family-name:var(--font-montserrat)]
              hover:bg-[rgba(255,234,158,0.2)] hover:border-[#FFEA9E]
              focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2
              transition-all cursor-pointer text-left
            "
          >
            <PenIcon className="w-5 h-5 shrink-0" />
            <span className="truncate opacity-70">
              Hom nay, ban muon gui loi cam on va ghi nhan den ai?
            </span>
          </button>

          {/* Tim kiem input */}
          <SearchBar />
        </div>
      </div>

      {/* Compose dialog */}
      {isComposeOpen && (
        <ComposeKudosDialog onClose={() => setIsComposeOpen(false)} />
      )}
    </section>
  );
}

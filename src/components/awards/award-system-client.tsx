"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { AwardCategoryDetail } from "@/types/awards";
import type { Locale } from "@/i18n/translations";
import { AwardNav } from "./award-nav";
import { AwardCard } from "./award-card";

type AwardSystemClientProps = {
  awards: AwardCategoryDetail[];
  locale: Locale;
};

export function AwardSystemClient({
  awards,
  locale,
}: AwardSystemClientProps) {
  const [activeSlug, setActiveSlug] = useState(awards[0]?.slug ?? "");
  const isScrollingRef = useRef(false);

  const handleNavClick = useCallback((slug: string) => {
    isScrollingRef.current = true;
    setActiveSlug(slug);

    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }

    setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    const sections = awards
      .map((a) => document.getElementById(a.slug))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
            break;
          }
        }
      },
      { threshold: 0.5 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [awards]);

  // Handle initial hash scroll
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && awards.some((a) => a.slug === hash)) {
      setTimeout(() => {
        handleNavClick(hash);
      }, 300);
    }
  }, [awards, handleNavClick]);

  const navItems = awards.map((a) => ({ label: a.name, slug: a.slug }));

  return (
    <div className="w-full flex flex-row gap-20 max-md:flex-col max-lg:gap-10">
      <AwardNav
        items={navItems}
        activeSlug={activeSlug}
        onItemClick={handleNavClick}
      />
      <div className="flex-1 flex flex-col gap-20">
        {awards.map((award) => (
          <AwardCard key={award.id} award={award} locale={locale} />
        ))}
      </div>
    </div>
  );
}

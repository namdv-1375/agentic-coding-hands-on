"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { Locale } from "@/i18n/translations";
import {
  FlagVnIcon,
  FlagEnIcon,
  ChevronDownIcon,
} from "@/components/ui/icons";

type LanguageSelectorProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

const LANGUAGES: { value: Locale; label: string; flag: React.ReactNode }[] = [
  { value: "vi", label: "VN", flag: <FlagVnIcon /> },
  { value: "en", label: "EN", flag: <FlagEnIcon /> },
];

const LOCALE_LABELS: Record<Locale, string> = { vi: "VN", en: "EN" };

export function LanguageSelector({
  locale,
  onLocaleChange,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // T020: Focus the selected option when dropdown opens
  useEffect(() => {
    if (isOpen && listboxRef.current) {
      const selected = listboxRef.current.querySelector<HTMLElement>(
        '[aria-selected="true"]',
      );
      selected?.focus();
    }
  }, [isOpen]);

  // T019: Keyboard navigation on listbox
  const handleListboxKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const options = listboxRef.current?.querySelectorAll<HTMLElement>(
        '[role="option"]',
      );
      if (!options?.length) return;

      const currentIndex = Array.from(options).findIndex(
        (opt) => opt === document.activeElement,
      );

      switch (e.key) {
        case "ArrowDown": {
          e.preventDefault();
          const next = (currentIndex + 1) % options.length;
          options[next].focus();
          break;
        }
        case "ArrowUp": {
          e.preventDefault();
          const prev =
            currentIndex <= 0 ? options.length - 1 : currentIndex - 1;
          options[prev].focus();
          break;
        }
        case "Enter":
        case " ": {
          e.preventDefault();
          if (currentIndex >= 0) {
            const value = LANGUAGES[currentIndex].value;
            handleSelect(value);
          }
          break;
        }
        case "Tab":
          setIsOpen(false);
          break;
        case "Escape":
          setIsOpen(false);
          break;
      }
    },
    [locale],
  );

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  // T017: Reselect guard — skip cookie write if same locale
  function handleSelect(value: Locale) {
    if (value === locale) {
      setIsOpen(false);
      return;
    }
    document.cookie = `locale=${value};path=/;max-age=${60 * 60 * 24 * 365}`;
    onLocaleChange(value);
    setIsOpen(false);
  }

  const currentFlag = locale === "vi" ? <FlagVnIcon /> : <FlagEnIcon />;

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-0.5 p-4 rounded cursor-pointer
          hover:bg-white/10 transition-colors duration-150
          focus-visible:outline-2 focus-visible:outline-[#998C5F] focus-visible:outline-offset-2
          max-md:p-2"
      >
        <span className="w-6 h-6">{currentFlag}</span>
        <span
          className="text-base font-bold text-white tracking-[0.15px]
            font-[family-name:var(--font-montserrat)]"
        >
          {LOCALE_LABELS[locale]}
        </span>
        <span
          className={`w-6 h-6 transition-transform duration-200 ease-out ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      {isOpen && (
        <ul
          ref={listboxRef}
          role="listbox"
          onKeyDown={handleListboxKeyDown}
          className="absolute right-0 top-full mt-1
            bg-[#00070C] rounded-lg border border-[#998C5F]
            p-1.5 z-60
            opacity-100 translate-y-0
            transition-[opacity,transform] duration-150 ease-out"
        >
          {LANGUAGES.map((lang) => (
            <li
              key={lang.value}
              role="option"
              tabIndex={0}
              aria-selected={locale === lang.value}
              onClick={() => handleSelect(lang.value)}
              className={`flex items-center gap-1 p-4 h-14 cursor-pointer
                transition-colors duration-150
                focus-visible:outline-2 focus-visible:outline-[#998C5F] focus-visible:outline-offset-2
                ${
                  locale === lang.value
                    ? "bg-[rgba(255,234,158,0.2)] rounded-sm hover:bg-[rgba(255,234,158,0.3)]"
                    : "hover:bg-[rgba(255,255,255,0.1)] rounded"
                }`}
            >
              <span className="w-6 h-6">{lang.flag}</span>
              <span
                className="text-base leading-6 font-bold text-white tracking-[0.15px]
                  font-[family-name:var(--font-montserrat)]"
              >
                {lang.label}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

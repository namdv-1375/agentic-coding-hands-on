"use client";

import { useState, useEffect, useRef } from "react";

type HashtagInputProps = {
  selected: string[];
  onChange: (hashtags: string[]) => void;
  error?: string;
};

export function HashtagInput({ selected, onChange, error }: HashtagInputProps) {
  const [available, setAvailable] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/hashtags")
      .then((res) => res.json())
      .then((data) => {
        const typed = data as { hashtags?: string[] };
        setAvailable(typed.hashtags ?? []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function addHashtag(tag: string) {
    if (selected.length >= 5 || selected.includes(tag)) return;
    onChange([...selected, tag]);
    setIsOpen(false);
  }

  function removeHashtag(tag: string) {
    onChange(selected.filter((t) => t !== tag));
  }

  const unselected = available.filter((t) => !selected.includes(t));

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-start md:gap-4">
      <div className="flex items-center gap-0.5 shrink-0">
        <span className="text-[22px] font-bold leading-7 text-[#00101A] font-[family-name:var(--font-montserrat)]">
          Hashtag
        </span>
        <span className="text-base font-bold text-[#CF1322] font-[family-name:var(--font-montserrat)]">
          *
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2" ref={containerRef}>
        {selected.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1.5 h-8 px-3 rounded-full bg-[rgba(0,16,26,0.1)] text-sm font-bold text-[#00101A] font-[family-name:var(--font-montserrat)]"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeHashtag(tag)}
              className="text-[#00101A]/60 hover:text-[#00101A] text-xs leading-none"
              aria-label={`Remove ${tag}`}
            >
              ✕
            </button>
          </span>
        ))}

        {selected.length < 5 && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 h-12 px-2 py-1 border border-[#998C5F] rounded text-[#999] text-base font-bold font-[family-name:var(--font-montserrat)] hover:bg-black/5 transition-colors"
            >
              <span className="text-lg leading-none">+</span>
              <span className="flex flex-col items-start text-sm leading-tight">
                <span>Hashtag</span>
                <span className="text-xs">Tối đa 5</span>
              </span>
            </button>

            {isOpen && unselected.length > 0 && (
              <ul className="absolute top-full left-0 mt-1 z-50 bg-white border border-[#998C5F] rounded-lg py-1 max-h-[200px] overflow-y-auto min-w-[160px] shadow-lg">
                {unselected.map((tag) => (
                  <li key={tag}>
                    <button
                      type="button"
                      onClick={() => addHashtag(tag)}
                      className="w-full px-3 py-2 text-left text-sm font-bold text-[#00101A] hover:bg-[rgba(255,234,158,0.3)] transition-colors font-[family-name:var(--font-montserrat)]"
                    >
                      {tag}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm font-medium text-[#CF1322] font-[family-name:var(--font-montserrat)]">
          {error}
        </p>
      )}
    </div>
  );
}

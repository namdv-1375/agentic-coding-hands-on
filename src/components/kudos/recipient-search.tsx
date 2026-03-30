"use client";

import { useState, useEffect, useRef } from "react";
import { Avatar } from "./avatar";
import type { KudosUserProfile } from "@/types/kudos";

type RecipientSearchProps = {
  selectedRecipient: KudosUserProfile | null;
  onSelect: (user: KudosUserProfile) => void;
  onClear: () => void;
};

export function RecipientSearch({
  selectedRecipient,
  onSelect,
  onClear,
}: RecipientSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KudosUserProfile[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 1) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`);
        const data = (await res.json()) as { users?: KudosUserProfile[] };
        setResults(data.users ?? []);
        setIsOpen(true);
      } catch {
        setResults([]);
      }
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (selectedRecipient) {
    return (
      <div className="flex items-center gap-3 h-14 px-6 py-4 border border-[#998C5F] rounded-lg bg-transparent">
        <Avatar src={selectedRecipient.avatar_url} name={selectedRecipient.full_name} size={32} />
        <div className="flex-1 min-w-0">
          <p className="text-base font-bold text-[#00101A] truncate font-[family-name:var(--font-montserrat)]">
            {selectedRecipient.full_name}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-[#00101A]/50 hover:text-[#00101A] text-lg min-w-[24px] min-h-[24px] flex items-center justify-center"
          aria-label="Remove recipient"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center h-14 px-6 py-4 border border-[#998C5F] rounded-lg bg-transparent">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kiếm"
          className="flex-1 bg-transparent text-base font-bold leading-6 text-[#00101A] outline-none placeholder:text-[#999] placeholder:tracking-[0.15px] font-[family-name:var(--font-montserrat)]"
        />
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00101A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {isOpen && results.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-0 z-50 bg-white border border-[#998C5F] rounded-b-lg py-1 max-h-[240px] overflow-y-auto shadow-lg">
          {results.map((user) => (
            <li key={user.id}>
              <button
                type="button"
                onClick={() => {
                  onSelect(user);
                  setQuery("");
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-6 py-3 hover:bg-[rgba(255,234,158,0.3)] transition-colors text-left"
              >
                <Avatar src={user.avatar_url} name={user.full_name} size={32} />
                <div className="min-w-0">
                  <p className="text-base font-bold text-[#00101A] truncate font-[family-name:var(--font-montserrat)]">
                    {user.full_name}
                  </p>
                  <p className="text-sm text-[#999] font-[family-name:var(--font-montserrat)]">
                    {user.department}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {isOpen && results.length === 0 && query.length >= 1 && (
        <div className="absolute top-full left-0 right-0 mt-0 z-50 bg-white border border-[#998C5F] rounded-b-lg py-3 px-6 shadow-lg">
          <p className="text-base text-[#999] text-center font-[family-name:var(--font-montserrat)]">
            Không tìm thấy kết quả
          </p>
        </div>
      )}
    </div>
  );
}

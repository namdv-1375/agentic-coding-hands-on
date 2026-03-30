"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { SearchIcon } from "@/components/ui/kudos-icons";
import { Avatar } from "./avatar";

type SearchResult = {
  id: string;
  full_name: string;
  avatar_url: string | null;
  department: string | null;
};

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchResults = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/profiles/search?q=${encodeURIComponent(q)}`,
      );
      if (!res.ok) throw new Error("Search failed");
      const data = (await res.json()) as SearchResult[] | { data: SearchResult[] };
      setResults(Array.isArray(data) ? data : data.data ?? []);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
      setHasSearched(true);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (query.length < 2) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      fetchResults(query);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, fetchResults]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigate = useCallback((userId: string) => {
    window.location.href = `/profile/${userId}`;
  }, []);

  const showDropdown = isFocused && (query.length >= 2 || hasSearched);

  return (
    <div ref={containerRef} className="relative w-full md:w-[381px]">
      <div
        className={`
          h-[56px] md:h-[72px]
          flex items-center gap-2 px-4
          rounded-full
          border bg-[rgba(255,234,158,0.1)]
          font-[family-name:var(--font-montserrat)]
          transition-all
          ${isFocused ? "border-[#FFEA9E]" : "border-[#998C5F]"}
        `}
      >
        <SearchIcon className="w-5 h-5 text-white shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Tim kiem profile Sunner"
          aria-label="Tim kiem profile Sunner"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          role="combobox"
          className="
            flex-1 bg-transparent text-white text-base font-bold
            placeholder:text-white/50 placeholder:font-bold
            outline-none
            font-[family-name:var(--font-montserrat)]
          "
        />
      </div>

      {/* Search results dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          className="
            absolute top-full left-0 right-0 mt-2 z-30
            bg-[#00070C] border border-[#998C5F] rounded-lg
            py-2 max-h-[320px] overflow-y-auto
          "
        >
          {isLoading && (
            <p className="px-4 py-3 text-sm text-white/50 font-[family-name:var(--font-montserrat)]">
              Dang tim kiem...
            </p>
          )}

          {!isLoading && hasSearched && results.length === 0 && (
            <p className="px-4 py-3 text-sm text-white/50 font-[family-name:var(--font-montserrat)]">
              Khong tim thay ket qua
            </p>
          )}

          {results.map((result) => (
            <button
              key={result.id}
              type="button"
              role="option"
              onClick={() => handleNavigate(result.id)}
              className="
                w-full flex items-center gap-3 px-4 py-3
                hover:bg-[rgba(255,234,158,0.05)]
                transition-colors text-left
              "
            >
              <Avatar
                src={result.avatar_url}
                name={result.full_name}
                size={40}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-white truncate font-[family-name:var(--font-montserrat)]">
                  {result.full_name}
                </span>
                {result.department && (
                  <span className="text-xs text-[#999] truncate font-[family-name:var(--font-montserrat)]">
                    {result.department}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

type FilterDropdownProps = {
  options: string[];
  selectedValue: string | null;
  onSelect: (value: string | null) => void;
  onClose: () => void;
  isOpen: boolean;
};

export function FilterDropdown({
  options,
  selectedValue,
  onSelect,
  onClose,
  isOpen,
}: FilterDropdownProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (isOpen) {
      listRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (listRef.current && !listRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <ul
      ref={listRef}
      role="listbox"
      aria-expanded={isOpen}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="
        absolute top-full left-0 mt-2 z-20
        min-w-[200px] max-h-[300px] overflow-y-auto
        bg-[#00070C] border border-[#998C5F] rounded-lg
        py-2 opacity-100 transition-opacity duration-200
      "
    >
      <li
        role="option"
        aria-selected={selectedValue === null}
        className={`
          px-4 py-3 cursor-pointer text-sm font-bold
          font-[family-name:var(--font-montserrat)]
          hover:bg-[rgba(255,234,158,0.1)]
          ${selectedValue === null ? "text-[#FFEA9E]" : "text-white"}
        `}
        onClick={() => {
          onSelect(null);
          onClose();
        }}
      >
        Tat ca
      </li>
      {options.map((option) => (
        <li
          key={option}
          role="option"
          aria-selected={selectedValue === option}
          className={`
            px-4 py-3 cursor-pointer text-sm font-bold
            font-[family-name:var(--font-montserrat)]
            hover:bg-[rgba(255,234,158,0.1)]
            ${selectedValue === option ? "text-[#FFEA9E]" : "text-white"}
          `}
          onClick={() => {
            onSelect(option);
            onClose();
          }}
        >
          {option}
        </li>
      ))}
    </ul>
  );
}

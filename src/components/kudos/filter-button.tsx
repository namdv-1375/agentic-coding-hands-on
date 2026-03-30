"use client";

type FilterButtonProps = {
  label: string;
  isOpen: boolean;
  isActive: boolean;
  onClick: () => void;
};

function ChevronDownIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 8 4 4 4-4" />
    </svg>
  );
}

export function FilterButton({
  label,
  isOpen,
  isActive,
  onClick,
}: FilterButtonProps) {
  const activeStyles = isActive
    ? "bg-[rgba(255,234,158,0.3)] border-[#FFEA9E] text-[#FFEA9E]"
    : "bg-[rgba(255,234,158,0.1)] border-[#998C5F] text-white";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-haspopup="listbox"
      className={`
        flex items-center gap-2 px-4 py-4
        border rounded
        hover:bg-[rgba(255,234,158,0.2)] hover:border-[#FFEA9E]
        focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2
        transition-all duration-150
        font-bold text-base font-[family-name:var(--font-montserrat)]
        ${activeStyles}
      `}
    >
      {label}
      <span
        className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
      >
        <ChevronDownIcon />
      </span>
    </button>
  );
}

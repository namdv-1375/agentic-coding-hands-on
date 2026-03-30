type AwardNavItemProps = {
  label: string;
  slug: string;
  isActive: boolean;
  onClick: (slug: string) => void;
};

export function AwardNavItem({
  label,
  slug,
  isActive,
  onClick,
}: AwardNavItemProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(slug)}
      className={`w-full text-left px-4 py-4 flex items-center gap-1
        font-bold text-sm leading-5
        font-[family-name:var(--font-montserrat)]
        transition-all duration-200 ease-in-out
        focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-[-2px]
        ${
          isActive
            ? "border-b border-[#FFEA9E] text-[#FFEA9E] tracking-[0.1px]"
            : "rounded text-white tracking-[0.25px] hover:bg-[rgba(255,234,158,0.10)] hover:text-[#FFEA9E]"
        }`}
    >
      {isActive && (
        <span
          className="w-2 h-2 rounded-full bg-[#FFEA9E] flex-shrink-0"
          aria-hidden="true"
        />
      )}
      {label}
    </button>
  );
}

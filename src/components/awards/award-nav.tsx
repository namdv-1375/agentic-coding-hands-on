import { AwardNavItem } from "./award-nav-item";

type NavItem = {
  label: string;
  slug: string;
};

type AwardNavProps = {
  items: NavItem[];
  activeSlug: string;
  onItemClick: (slug: string) => void;
};

export function AwardNav({ items, activeSlug, onItemClick }: AwardNavProps) {
  return (
    <nav
      role="navigation"
      aria-label="Award categories"
      className="w-[178px] flex flex-col gap-4 sticky top-20
        max-md:hidden
        max-lg:w-[150px]"
    >
      {items.map((item) => (
        <AwardNavItem
          key={item.slug}
          label={item.label}
          slug={item.slug}
          isActive={item.slug === activeSlug}
          onClick={onItemClick}
        />
      ))}
    </nav>
  );
}

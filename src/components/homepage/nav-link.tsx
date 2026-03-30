type NavLinkProps = {
  href: string;
  label: string;
  isActive: boolean;
};

export function NavLink({ href, label, isActive }: NavLinkProps) {
  return (
    <a
      href={href}
      data-active={isActive ? "true" : undefined}
      aria-current={isActive ? "page" : undefined}
      className={`
        px-3 py-2 text-sm font-bold leading-5 tracking-[0.1px]
        font-[family-name:var(--font-montserrat)]
        transition-colors duration-150 ease-in-out
        ${
          isActive
            ? "text-[#FFEA9E] border-b border-[#FFEA9E] [text-shadow:0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]"
            : "text-white hover:bg-[#FFEA9E]/10 hover:rounded"
        }
      `}
    >
      {label}
    </a>
  );
}

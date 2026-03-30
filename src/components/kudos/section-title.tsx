type SectionTitleProps = {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({
  children,
  subtitle,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {subtitle && (
        <span className="text-sm font-bold text-[#FFEA9E] uppercase tracking-wider font-[family-name:var(--font-montserrat)]">
          {subtitle}
        </span>
      )}
      <h2
        className="
          text-[36px] leading-[44px]
          md:text-[48px] md:leading-[56px]
          lg:text-[57px] lg:leading-[64px]
          font-bold text-[#FFEA9E] tracking-[-0.25px]
          font-[family-name:var(--font-montserrat)]
        "
      >
        {children}
      </h2>
    </div>
  );
}

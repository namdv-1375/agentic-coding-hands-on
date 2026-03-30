type StatRowProps = {
  label: string;
  value: number;
};

export function StatRow({ label, value }: StatRowProps) {
  return (
    <div className="flex items-center justify-between gap-2 w-full min-h-[40px]">
      <dt className="text-[16px] md:text-[22px] leading-[24px] md:leading-[28px] font-bold text-white font-[family-name:var(--font-montserrat)]">
        {label}
      </dt>
      <dd className="text-[24px] md:text-[32px] leading-[32px] md:leading-[40px] font-bold text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
        {value}
      </dd>
    </div>
  );
}

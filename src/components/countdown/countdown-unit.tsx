import { DigitCard } from "@/components/countdown/digit-card";

type CountdownUnitProps = {
  value: number;
  label: string;
};

export function CountdownUnit({ value, label }: CountdownUnitProps) {
  const padded = String(value).padStart(2, "0");
  const tens = padded[0];
  const ones = padded[1];

  return (
    <div className="flex flex-col items-start gap-2 md:gap-3 lg:gap-[21px] lg:w-[175px]">
      <div className="flex gap-2 md:gap-3 lg:gap-[21px]">
        <DigitCard digit={tens} />
        <DigitCard digit={ones} />
      </div>
      <span
        className="font-[family-name:var(--font-montserrat)] font-bold text-white
          text-base leading-6 md:text-2xl md:leading-8 lg:text-4xl lg:leading-[48px]"
      >
        {label}
      </span>
    </div>
  );
}

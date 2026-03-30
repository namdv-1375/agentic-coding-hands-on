type CountdownDigitProps = {
  value: string;
};

export function CountdownDigit({ value }: CountdownDigitProps) {
  return (
    <div
      data-testid="countdown-digit"
      className="flex items-center justify-center
        w-[51.2px] h-[81.92px]
        border-[0.5px] border-[#FFEA9E]
        bg-[linear-gradient(180deg,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0.05)_100%)]
        font-[family-name:var(--font-montserrat)]
        text-5xl font-bold leading-[63px] text-white
        max-md:w-10 max-md:h-16 max-md:text-[32px] max-md:leading-[40px]"
    >
      {value}
    </div>
  );
}

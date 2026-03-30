type DigitCardProps = {
  digit: string;
};

export function DigitCard({ digit }: DigitCardProps) {
  return (
    <div
      data-testid="digit-card"
      className="flex items-center justify-center
        w-[48px] h-[77px] md:w-[60px] md:h-[96px] lg:w-[77px] lg:h-[123px]
        rounded-xl border-[0.75px] border-[#FFEA9E] opacity-50
        backdrop-blur-[25px]
        bg-[linear-gradient(180deg,#FFF_0%,rgba(255,255,255,0.10)_100%)]"
    >
      <span
        className="font-['Digital_Numbers'] text-white text-center
          text-[46px] md:text-[58px] lg:text-[74px]"
      >
        {digit}
      </span>
    </div>
  );
}

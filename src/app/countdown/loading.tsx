export default function CountdownLoading() {
  return (
    <div className="min-h-screen min-h-svh bg-[#00101A] flex flex-col items-center justify-center gap-6 animate-pulse">
      {/* Title skeleton */}
      <div className="h-7 w-64 rounded bg-[#2E3940] md:h-9 md:w-80 lg:h-12 lg:w-96" />

      {/* Timer skeleton */}
      <div className="flex items-center gap-6 md:gap-10 lg:gap-[60px]">
        {/* 3 units × (2 digit cards + label) */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col items-start gap-2 lg:gap-[21px]">
            <div className="flex gap-2 lg:gap-[21px]">
              <div className="w-[48px] h-[77px] md:w-[60px] md:h-[96px] lg:w-[77px] lg:h-[123px] rounded-xl bg-[#2E3940]" />
              <div className="w-[48px] h-[77px] md:w-[60px] md:h-[96px] lg:w-[77px] lg:h-[123px] rounded-xl bg-[#2E3940]" />
            </div>
            <div className="h-6 w-16 rounded bg-[#2E3940] lg:h-12 lg:w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AwardsLoading() {
  return (
    <div className="min-h-screen bg-[#00101A] animate-pulse">
      {/* Header skeleton */}
      <div className="h-20 bg-[rgba(16,20,23,0.80)]" />

      {/* Hero banner skeleton */}
      <div className="w-full h-[547px] bg-[#0B1820]" />

      {/* Content skeleton */}
      <div className="px-[144px] py-24 flex flex-col gap-[120px] max-md:px-4 max-lg:px-12">
        {/* Title skeleton */}
        <div className="max-w-[1152px] flex flex-col gap-4">
          <div className="h-8 w-64 bg-[#1a2a36] rounded mx-auto" />
          <div className="h-px bg-[#2E3940]" />
          <div className="h-16 w-[500px] bg-[#1a2a36] rounded" />
        </div>

        {/* Award cards skeleton */}
        <div className="flex gap-20">
          {/* Sidebar skeleton */}
          <div className="w-[178px] flex flex-col gap-4 max-md:hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 bg-[#1a2a36] rounded" />
            ))}
          </div>
          {/* Cards skeleton */}
          <div className="flex-1 flex flex-col gap-20">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-10 max-md:flex-col">
                <div className="w-[336px] h-[336px] bg-[#1a2a36] rounded-3xl flex-shrink-0 max-md:w-[280px] max-md:h-[280px] max-md:mx-auto" />
                <div className="flex-1 bg-[#1a2a36] rounded-2xl h-[336px]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SunKudosLoading() {
  return (
    <div className="min-h-screen bg-[#00101A] animate-pulse">
      {/* Header skeleton */}
      <div className="h-20 bg-[rgba(16,20,23,0.80)]" />

      {/* Hero banner skeleton */}
      <div className="w-full h-[512px] bg-[#0B1820]" />

      {/* KV Hero skeleton */}
      <div className="px-[144px] py-24 flex flex-col gap-[120px] max-md:px-4 max-lg:px-12">
        <div className="max-w-[1152px] w-full mx-auto flex flex-col gap-2.5">
          <div className="h-11 w-80 bg-[#1a2a36] rounded" />
          <div className="h-[104px] w-[593px] bg-[#1a2a36] rounded max-md:w-full" />
          <div className="flex gap-4 max-md:flex-col">
            <div className="flex-1 h-[72px] bg-[#1a2a36] rounded-full" />
            <div className="w-[381px] h-[72px] bg-[#1a2a36] rounded-full max-md:w-full" />
          </div>
        </div>

        {/* Highlight Kudos skeleton */}
        <div className="w-full flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="h-5 w-48 bg-[#1a2a36] rounded" />
            <div className="h-16 w-96 bg-[#1a2a36] rounded" />
            <div className="flex gap-2">
              <div className="h-14 w-32 bg-[#1a2a36] rounded" />
              <div className="h-14 w-32 bg-[#1a2a36] rounded" />
            </div>
          </div>
          <div className="flex gap-6 overflow-hidden">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="w-[528px] h-[480px] bg-[#1a2a36] flex-shrink-0
                  max-md:w-full"
              />
            ))}
          </div>
        </div>

        {/* All Kudos skeleton */}
        <div className="w-full flex flex-col gap-10">
          <div className="h-16 w-64 bg-[#1a2a36] rounded" />
          <div className="flex gap-20 max-md:flex-col">
            {/* Feed skeleton */}
            <div className="flex-1 flex flex-col gap-10 max-w-[680px]">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[400px] bg-[#1a2a36] rounded-3xl"
                />
              ))}
            </div>
            {/* Sidebar skeleton */}
            <div className="w-[422px] flex flex-col gap-6 max-md:w-full">
              <div className="h-[350px] bg-[#1a2a36] border border-[#998C5F]" />
              <div className="h-[400px] bg-[#1a2a36] border border-[#998C5F]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

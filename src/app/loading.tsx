export default function HomepageLoading() {
  return (
    <div className="min-h-screen bg-[#00101A] animate-pulse">
      {/* Header skeleton */}
      <div className="fixed top-0 w-full h-20 bg-[#101417]/80 z-50 px-[144px] flex items-center justify-between max-md:px-4 max-lg:px-12">
        <div className="h-12 w-13 rounded bg-[#2E3940]" />
        <div className="flex gap-6">
          <div className="h-5 w-24 rounded bg-[#2E3940]" />
          <div className="h-5 w-32 rounded bg-[#2E3940]" />
          <div className="h-5 w-20 rounded bg-[#2E3940]" />
        </div>
        <div className="flex gap-4">
          <div className="h-10 w-10 rounded bg-[#2E3940]" />
          <div className="h-10 w-10 rounded bg-[#2E3940]" />
          <div className="h-10 w-10 rounded bg-[#2E3940]" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="pt-[176px] px-[144px] flex flex-col items-center gap-10 max-md:px-4 max-lg:px-12">
        <div className="h-32 w-[600px] rounded bg-[#2E3940] max-md:w-full" />
        <div className="h-6 w-40 rounded bg-[#2E3940]" />
        <div className="flex gap-4">
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
          <div className="w-[51px] h-[82px] rounded bg-[#2E3940]" />
        </div>
        <div className="flex gap-6 mt-6">
          <div className="h-[60px] w-[276px] rounded-lg bg-[#2E3940]" />
          <div className="h-[60px] w-[276px] rounded-lg bg-[#2E3940]" />
        </div>
      </div>

      {/* Awards section skeleton */}
      <div className="mt-[120px] px-[144px] max-md:px-4 max-lg:px-12">
        <div className="h-8 w-48 rounded bg-[#2E3940] mb-4" />
        <div className="h-px w-full bg-[#2E3940] mb-4" />
        <div className="h-12 w-64 rounded bg-[#2E3940] mb-20" />
        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-4">
              <div className="aspect-square rounded-lg bg-[#2E3940]" />
              <div className="h-6 w-32 rounded bg-[#2E3940]" />
              <div className="h-12 w-full rounded bg-[#2E3940]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

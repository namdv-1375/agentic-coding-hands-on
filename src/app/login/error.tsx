"use client";

export default function LoginError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#00101A] flex items-center justify-center">
      <div className="text-center text-white">
        <h2 className="text-xl font-bold mb-4">Something went wrong</h2>
        <p className="text-gray-400 mb-6">{error.message}</p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-[#FFEA9E] text-[#00101A] rounded-lg font-bold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

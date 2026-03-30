"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function HomepageError({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#00101A] text-white">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-gray-400">{error.message}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-lg bg-[#FFEA9E] px-6 py-3 font-bold text-[#00101A] transition-colors hover:bg-[#FFD54F]"
        >
          Try again
        </button>
      </div>
    </main>
  );
}

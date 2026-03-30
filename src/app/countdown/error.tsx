"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CountdownError({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen min-h-svh items-center justify-center bg-[#00101A] text-white">
      <div className="text-center">
        <h1 className="text-2xl font-bold font-[family-name:var(--font-montserrat)]">
          Không thể tải trang đếm ngược
        </h1>
        <p className="mt-2 text-gray-400">{error.message}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-lg bg-[#FFEA9E] px-6 py-3 font-bold text-[#00101A] transition-colors hover:bg-[#FFD54F]"
        >
          Thử lại
        </button>
      </div>
    </main>
  );
}

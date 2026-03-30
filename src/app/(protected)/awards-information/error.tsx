"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AwardsError({ reset }: ErrorProps) {
  return (
    <div className="min-h-screen bg-[#00101A] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 text-center px-4">
        <h1
          className="text-2xl font-bold text-[#FFEA9E]
            font-[family-name:var(--font-montserrat)]"
        >
          Không thể tải thông tin giải thưởng
        </h1>
        <p
          className="text-base text-white
            font-[family-name:var(--font-montserrat)]"
        >
          Đã xảy ra lỗi khi tải trang. Vui lòng thử lại.
        </p>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-3 bg-[#FFEA9E] rounded text-[#00101A] font-bold
            font-[family-name:var(--font-montserrat)]
            transition-all duration-150 ease-in-out
            hover:bg-[#FAE287] hover:-translate-y-px
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFEA9E]"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}

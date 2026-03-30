import Image from "next/image";
import { CountdownTimer } from "@/components/countdown/countdown-timer";

export default function CountdownPage() {
  return (
    <div
      className="min-h-screen min-h-svh bg-[#00101A] relative overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/bg-countdown-artwork.webp"
        alt=""
        fill
        priority
        className="object-cover z-0"
        aria-hidden="true"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <main
        className="relative z-10 flex flex-col items-center justify-center min-h-screen min-h-svh
          px-4 py-6 md:px-16 md:py-12 lg:px-[144px] lg:py-24 gap-6
          animate-[fadeInUp_500ms_ease-out]"
      >
        <h1
          className="font-[family-name:var(--font-montserrat)] font-bold italic text-white text-center
            text-xl leading-7 md:text-[28px] md:leading-9 lg:text-4xl lg:leading-[48px]"
        >
          Sự kiện sẽ bắt đầu sau
        </h1>

        <CountdownTimer />
      </main>
    </div>
  );
}

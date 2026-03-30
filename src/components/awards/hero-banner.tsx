import Image from "next/image";

type HeroBannerProps = {
  imageUrl: string;
  alt: string;
};

export function HeroBanner({ imageUrl, alt }: HeroBannerProps) {
  return (
    <section className="relative w-full h-[547px] max-md:h-auto max-md:aspect-video">
      <Image
        src={imageUrl}
        alt={alt}
        fill
        priority
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}

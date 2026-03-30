import Image from "next/image";

type AwardImageProps = {
  imageUrl: string;
  alt: string;
};

export function AwardImage({ imageUrl, alt }: AwardImageProps) {
  return (
    <div
      className="w-[336px] h-[336px] flex-shrink-0 rounded-3xl
        border border-[#FFEA9E] overflow-hidden
        shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]
        max-md:w-[280px] max-md:h-[280px] max-md:mx-auto
        max-lg:w-[280px] max-lg:h-[280px]"
    >
      <Image
        src={imageUrl}
        alt={alt}
        width={336}
        height={336}
        className="w-full h-full object-cover mix-blend-screen"
        sizes="(max-width: 768px) 280px, 336px"
        loading="lazy"
      />
    </div>
  );
}

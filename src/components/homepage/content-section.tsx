import Image from "next/image";
import { getContentData } from "@/components/homepage/content-data";
import type { Locale } from "@/i18n/translations";

type ContentSectionProps = {
  locale: Locale;
};

export function ContentSection({ locale }: ContentSectionProps) {
  const content = getContentData(locale);

  return (
    <section className="w-full max-w-[1152px] relative rounded-lg px-[104px] py-[120px] flex flex-col gap-8 max-md:px-4 max-md:py-10 max-lg:px-12 max-lg:py-16">
      {/* ROOT FURTHER watermark on right */}
      <Image
        src="/images/root-further.png"
        alt=""
        width={400}
        height={200}
        className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none max-md:hidden"
        aria-hidden="true"
      />

      {/* Content paragraphs */}
      <div className="relative z-10 flex flex-col gap-6">
        {content.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-base font-normal leading-7 text-white font-[family-name:var(--font-montserrat)]"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="relative z-10 text-center mt-4">
        <p className="text-xl font-bold leading-8 text-white italic font-[family-name:var(--font-montserrat)]">
          &ldquo;{content.quote}&rdquo;
        </p>
        <cite className="block mt-2 text-base font-normal text-white/70 not-italic font-[family-name:var(--font-montserrat)]">
          ({content.quoteAttribution})
        </cite>
      </blockquote>
    </section>
  );
}

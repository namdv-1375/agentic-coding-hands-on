import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { AwardCategory } from "@/types/homepage";

type AwardCardProps = {
  award: AwardCategory;
  detailLabel: string;
};

export function AwardCard({ award, detailLabel }: AwardCardProps) {
  return (
    <Link
      href={`/awards-information#${award.slug}`}
      data-testid="award-card"
      className="group flex flex-col gap-4 cursor-pointer
        transition-all duration-200 ease-out
        hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(255,234,158,0.15)]"
    >
      <div className="aspect-square rounded-lg overflow-hidden">
        <Image
          src={award.imageUrl}
          alt={award.name}
          width={336}
          height={336}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <h3 className="text-xl font-bold leading-8 text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
        {award.name}
      </h3>

      <p className="text-base font-normal leading-6 text-white font-[family-name:var(--font-montserrat)] line-clamp-2">
        {award.description}
      </p>

      <span className="inline-flex items-center gap-1 text-base font-bold leading-6 text-white font-[family-name:var(--font-montserrat)]">
        {detailLabel}
        <ArrowUpRightIcon className="w-6 h-6" />
      </span>
    </Link>
  );
}

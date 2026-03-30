"use client";

import { useState } from "react";
import Image from "next/image";

type KudoImageGalleryProps = {
  images: string[];
  maxVisible?: number;
};

function ImageThumbnail({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-[100px] h-[100px] rounded-lg bg-[#00101A]/10 flex items-center justify-center text-[#999] text-xs shrink-0">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={100}
      height={100}
      className="w-[100px] h-[100px] rounded-lg object-cover shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}

export function KudoImageGallery({
  images,
  maxVisible = 5,
}: KudoImageGalleryProps) {
  if (images.length === 0) return null;

  const visible = images.slice(0, maxVisible);

  return (
    <div className="flex gap-2 overflow-x-auto">
      {visible.map((img, i) => (
        <ImageThumbnail key={i} src={img} alt={`Kudos image ${i + 1}`} />
      ))}
    </div>
  );
}

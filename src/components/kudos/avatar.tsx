"use client";

import { useState } from "react";
import Image from "next/image";

type AvatarProps = {
  src: string | null;
  name: string;
  size?: number;
  className?: string;
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getColorFromName(name: string): string {
  const colors = [
    "#E57373", "#64B5F6", "#81C784", "#FFD54F",
    "#BA68C8", "#4DD0E1", "#FF8A65", "#A1887F",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({ src, name, size = 64, className = "" }: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`rounded-full border-[1.869px] border-white flex items-center justify-center shrink-0 font-bold text-white font-[family-name:var(--font-montserrat)] ${className}`}
        style={{
          width: size,
          height: size,
          backgroundColor: getColorFromName(name),
          fontSize: size * 0.35,
        }}
        aria-hidden="true"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      className={`rounded-full border-[1.869px] border-white object-cover shrink-0 ${className}`}
      onError={() => setHasError(true)}
    />
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";

type KudoHashtagsProps = {
  hashtags: string[];
  maxVisible?: number;
  dark?: boolean;
};

export function KudoHashtags({
  hashtags,
  maxVisible = 5,
  dark = false,
}: KudoHashtagsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const visible = hashtags.slice(0, maxVisible);
  const hasOverflow = hashtags.length > maxVisible;

  function handleClick(hashtag: string) {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.get("hashtag");
    if (current === hashtag) {
      params.delete("hashtag");
    } else {
      params.set("hashtag", hashtag);
    }
    router.push(`?${params.toString()}`, { scroll: false });
  }

  const textColor = dark ? "text-white" : "text-[#00101A]";
  const hoverColor = dark
    ? "hover:text-[#FFEA9E]"
    : "hover:text-[#00101A]/70";

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {visible.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => handleClick(tag)}
          className={`text-base font-bold ${textColor} ${hoverColor} cursor-pointer transition-colors font-[family-name:var(--font-montserrat)]`}
        >
          {tag}
        </button>
      ))}
      {hasOverflow && (
        <span className={`text-base font-bold ${textColor} opacity-60`}>
          ...
        </span>
      )}
    </div>
  );
}

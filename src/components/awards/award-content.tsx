import type { ReactNode } from "react";

type AwardContentProps = {
  title: string;
  titleId?: string;
  description: string;
  children: ReactNode;
};

export function AwardContent({
  title,
  titleId,
  description,
  children,
}: AwardContentProps) {
  return (
    <div
      className="flex-1 rounded-2xl flex flex-col gap-8 p-8
        bg-[rgba(0,16,26,0.40)] backdrop-blur-[32px]
        supports-[not(backdrop-filter:blur(1px))]:bg-[rgba(0,16,26,0.85)]"
    >
      <h2
        id={titleId}
        className="text-2xl font-bold leading-8 text-[#FFEA9E]
          font-[family-name:var(--font-montserrat)]"
      >
        {title}
      </h2>
      <p
        className="text-base font-bold leading-6 tracking-[0.5px] text-white text-justify
          font-[family-name:var(--font-montserrat)] whitespace-pre-line"
      >
        {description}
      </p>
      <div className="h-px bg-[#2E3940]" />
      {children}
    </div>
  );
}

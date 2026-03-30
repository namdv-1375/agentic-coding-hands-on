import { HeartIcon } from "@/components/ui/kudos-icons";

type EmptyStateProps = {
  message?: string;
};

export function EmptyState({
  message = "Chua co kudos nao -- hay la nguoi dau tien gui loi cam on!",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-[rgba(255,234,158,0.1)] flex items-center justify-center">
        <HeartIcon className="w-8 h-8 text-[#FFEA9E]" />
      </div>
      <p className="text-base font-bold text-white/60 max-w-md font-[family-name:var(--font-montserrat)]">
        {message}
      </p>
    </div>
  );
}

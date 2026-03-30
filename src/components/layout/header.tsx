import Image from "next/image";
import type { Locale } from "@/i18n/translations";

type HeaderProps = {
  locale?: Locale;
  languageSelector?: React.ReactNode;
};

export function Header({ languageSelector }: HeaderProps) {
  return (
    <header
      className="fixed top-0 w-full h-20 z-50 bg-[#0B0F12]/80 backdrop-blur-[12px]
        flex items-center justify-between px-36
        max-md:h-16 max-md:px-4
        max-lg:px-12"
    >
      <Image
        src="/images/logo-saa-2025.png"
        alt="Sun Annual Awards 2025"
        width={52}
        height={48}
        className="max-md:w-10 max-md:h-9"
      />
      {languageSelector ?? <div data-testid="language-selector-slot" />}
    </header>
  );
}

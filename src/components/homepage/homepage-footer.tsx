import Image from "next/image";
import Link from "next/link";
import { getTranslations, type Locale } from "@/i18n/translations";
import type { NavItem } from "@/types/homepage";

type HomepageFooterProps = {
  locale: Locale;
};

export function HomepageFooter({ locale }: HomepageFooterProps) {
  const t = getTranslations(locale);

  const navItems: NavItem[] = [
    { label: t["nav.aboutSaa"], href: "/" },
    { label: t["nav.awardsInformation"], href: "/awards-information" },
    { label: t["nav.sunKudos"], href: "/sun-kudos" },
    { label: t["nav.tieuChuanChung"], href: "/tieu-chuan-chung" },
  ];

  return (
    <footer
      role="contentinfo"
      className="w-full border-t border-[#2E3940] py-10 px-[90px]
        flex items-center justify-between
        max-md:flex-col max-md:items-center max-md:gap-6 max-md:py-6 max-md:px-4
        max-lg:py-8 max-lg:px-12"
    >
      <div className="flex items-center gap-20 max-md:flex-col max-md:gap-6">
        <Link href="/">
          <Image
            src="/images/logo-saa-2025.png"
            alt="SAA 2025"
            width={69}
            height={64}
            className="w-[69px] h-[64px]"
          />
        </Link>

        <nav
          role="navigation"
          className="flex items-center gap-6 max-md:flex-wrap max-md:justify-center"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-bold leading-6 tracking-[0.15px] text-white
                font-[family-name:var(--font-montserrat)]
                hover:text-[#FFEA9E] transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <p
        className="text-base font-bold leading-6 text-white text-center
          font-[family-name:var(--font-montserrat-alternates)]"
      >
        {t["footer.copyright"]}
      </p>
    </footer>
  );
}

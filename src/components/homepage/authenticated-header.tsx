"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLink } from "@/components/homepage/nav-link";
import { LanguageSelector } from "@/components/layout/language-selector";
import { BellIcon, UserAvatarIcon } from "@/components/ui/icons";
import { getTranslations, type Locale } from "@/i18n/translations";
import type { NavItem } from "@/types/homepage";

type AuthenticatedHeaderProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  userRole?: string;
};

export function AuthenticatedHeader({
  locale,
  onLocaleChange,
  userRole,
}: AuthenticatedHeaderProps) {
  const pathname = usePathname();
  const t = getTranslations(locale);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    { label: t["nav.aboutSaa"], href: "/" },
    { label: t["nav.awardsInformation"], href: "/awards-information" },
    { label: t["nav.sunKudos"], href: "/sun-kudos" },
  ];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="fixed top-0 w-full h-20 z-50
        bg-[#101417]/80 backdrop-blur-[12px]
        px-[144px] py-3 flex items-center justify-between
        max-md:px-4 max-md:h-16
        max-lg:px-12"
    >
      <div className="flex items-center gap-16">
        <Link href="/" aria-label="Home">
          <Image
            src="/images/logo-saa-2025.png"
            alt="SAA 2025"
            width={52}
            height={48}
            className="w-[52px] h-[48px]"
          />
        </Link>

        <nav
          role="navigation"
          aria-label="Main navigation"
          className="flex items-center gap-6 max-md:hidden"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
            />
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button
          aria-label="Notifications"
          className="relative flex items-center justify-center w-10 h-10 rounded text-white"
        >
          <BellIcon />
          <span
            data-testid="notification-badge"
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D4271D]"
          />
        </button>

        {/* Language selector */}
        <LanguageSelector locale={locale} onLocaleChange={onLocaleChange} />

        {/* User avatar */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            className="flex items-center justify-center rounded"
          >
            <UserAvatarIcon />
          </button>

          {profileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-12 w-48 rounded-lg bg-[#101417] border border-[#2E3940] py-2 shadow-lg
                transition-all duration-150 ease-out"
            >
              <button
                role="menuitem"
                className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#FFEA9E]/10"
              >
                {t["header.profile"]}
              </button>
              {userRole === "admin" && (
                <button
                  role="menuitem"
                  className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#FFEA9E]/10"
                >
                  {t["header.adminDashboard"]}
                </button>
              )}
              <button
                role="menuitem"
                className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#FFEA9E]/10"
              >
                {t["header.signOut"]}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

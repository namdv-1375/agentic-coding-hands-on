import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Image from "next/image";
import { createClient } from "@/libs/supabase/server";
import { HomepageClient } from "@/components/homepage/homepage-client";
import { Countdown } from "@/components/homepage/countdown";
import { CTAButtons } from "@/components/homepage/cta-buttons";
import { ContentSection } from "@/components/homepage/content-section";
import { AwardsSection } from "@/components/homepage/awards-section";
import { KudosSection } from "@/components/homepage/kudos-section";
import { HomepageFooter } from "@/components/homepage/homepage-footer";
import { WidgetButton } from "@/components/homepage/widget-button";
import type { Locale } from "@/i18n/translations";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const cookieStore = await cookies();
  const locale = (cookieStore.get("locale")?.value as Locale) || "vi";
  const userRole = (user.app_metadata?.role as string) || "";

  return (
    <div className="min-h-screen bg-[#00101A] relative overflow-x-hidden">
      {/* Z0: Background keyvisual */}
      <Image
        src="/images/bg-keyvisual.webp"
        alt=""
        fill
        priority
        className="object-cover z-0"
        style={{ maxHeight: "1392px" }}
        aria-hidden="true"
      />

      {/* Z1: Homepage gradient overlay */}
      <div
        className="gradient-homepage-overlay absolute inset-0 z-[1]"
        style={{ height: "1480px" }}
        aria-hidden="true"
      />

      {/* Header + client wrapper */}
      <HomepageClient initialLocale={locale} userRole={userRole}>
        {/* Main content */}
        <main
          className="relative z-10 flex flex-col items-center
            px-[144px] py-24 gap-[120px]
            max-md:px-4 max-md:py-6 max-md:gap-16
            max-lg:px-12 max-lg:gap-20"
          style={{ paddingTop: "176px" }}
        >
          {/* Hero section */}
          <section className="w-full max-w-[1224px] flex flex-col items-center gap-10">
            <Image
              src="/images/root-further.png"
              alt="ROOT FURTHER"
              width={600}
              height={200}
              className="w-auto h-auto max-w-full"
              priority
            />
            <Countdown locale={locale} />
            <CTAButtons locale={locale} />
          </section>

          {/* Content section (B4) */}
          <ContentSection locale={locale} />

          {/* Awards section (C) */}
          <AwardsSection locale={locale} />

          {/* Kudos section (D) */}
          <KudosSection locale={locale} />
        </main>
      </HomepageClient>

      {/* Footer */}
      <HomepageFooter locale={locale} />

      {/* Widget button */}
      <WidgetButton />
    </div>
  );
}

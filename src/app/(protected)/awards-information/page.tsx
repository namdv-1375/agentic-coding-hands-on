import { cookies } from "next/headers";
import { createClient } from "@/libs/supabase/server";
import { HomepageClient } from "@/components/homepage/homepage-client";
import { HomepageFooter } from "@/components/homepage/homepage-footer";
import { HeroBanner } from "@/components/awards/hero-banner";
import { SectionTitle } from "@/components/awards/section-title";
import { AwardSystemClient } from "@/components/awards/award-system-client";
import { SunKudosBlock } from "@/components/awards/sun-kudos-block";
import { AWARDS_DATA } from "@/components/awards/awards-data";
import type { Locale } from "@/i18n/translations";

export const dynamic = "force-dynamic";

export default async function AwardsInformationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const cookieStore = await cookies();
  const locale = (cookieStore.get("locale")?.value as Locale) || "vi";
  const userRole = (user?.app_metadata?.role as string) || "";

  return (
    <div className="min-h-screen bg-[#00101A]">
      <HomepageClient initialLocale={locale} userRole={userRole}>
        <HeroBanner
          imageUrl="/images/bg-keyvisual.webp"
          alt="ROOT FURTHER - Sun* Annual Awards 2025"
        />
        <main
          className="relative flex flex-col items-center
            px-[144px] py-24 gap-[120px]
            max-md:px-4 max-md:py-10 max-md:gap-16
            max-lg:px-12 max-lg:gap-20"
        >
          <SectionTitle locale={locale} />
          <AwardSystemClient awards={AWARDS_DATA} locale={locale} />
          <SunKudosBlock locale={locale} />
        </main>
      </HomepageClient>
      <HomepageFooter locale={locale} />
    </div>
  );
}

import Image from "next/image";
import { cookies } from "next/headers";
import { createClient } from "@/libs/supabase/server";
import { KudosPageClient } from "@/components/kudos/kudos-page-client";
import { HomepageFooter } from "@/components/homepage/homepage-footer";
import { KvHero } from "@/components/kudos/kv-hero";
import { HighlightSection } from "@/components/kudos/highlight-section";
import { SpotlightSection } from "@/components/kudos/spotlight-section";
import { AllKudosSection } from "@/components/kudos/all-kudos-section";
import {
  MOCK_HIGHLIGHT_KUDOS,
  MOCK_FEED_KUDOS,
  MOCK_STATS,
  MOCK_RECENT_GIFTS,
  MOCK_SPOTLIGHT,
} from "@/components/kudos/mock-data";
import type { Locale } from "@/i18n/translations";

export const dynamic = "force-dynamic";

export default async function SunKudosPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const cookieStore = await cookies();
  const locale = (cookieStore.get("locale")?.value as Locale) || "vi";
  const userRole = (user?.app_metadata?.role as string) || "";

  return (
    <div className="min-h-screen bg-[#00101A] relative">
      {/* Keyvisual Background */}
      <div className="absolute top-0 left-0 w-full h-[512px] z-0 overflow-hidden">
        <Image
          src="/images/bg-keyvisual.webp"
          alt=""
          fill
          className="object-cover"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 gradient-kudos-overlay" aria-hidden="true" />
      </div>

      <KudosPageClient initialLocale={locale} userRole={userRole}>
        <main
          className="relative z-[1] flex flex-col items-center
            pt-24 pb-[120px] gap-[120px]
            max-md:pt-10 max-md:pb-16 max-md:gap-16
            max-lg:gap-20"
        >
          <KvHero />
          <HighlightSection kudos={MOCK_HIGHLIGHT_KUDOS} />
          <SpotlightSection entries={MOCK_SPOTLIGHT} />
          <AllKudosSection
            kudos={MOCK_FEED_KUDOS}
            stats={MOCK_STATS}
            recentGifts={MOCK_RECENT_GIFTS}
          />
        </main>
      </KudosPageClient>
      <HomepageFooter locale={locale} />
    </div>
  );
}

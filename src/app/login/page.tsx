import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/libs/supabase/server";
import { LoginPageClient } from "@/components/login/login-page-client";
import type { Locale } from "@/i18n/translations";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  const { error } = await searchParams;
  const cookieStore = await cookies();
  const locale = (cookieStore.get("locale")?.value as Locale) || "vi";

  return <LoginPageClient initialLocale={locale} error={error} />;
}

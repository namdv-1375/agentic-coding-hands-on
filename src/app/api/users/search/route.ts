import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (query.length < 1) {
    return NextResponse.json({ users: [] });
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, badge, title, department, star_count")
    .ilike("full_name", `%${query}%`)
    .neq("id", user.id)
    .limit(10);

  if (error) {
    return NextResponse.json(
      { error: "Failed to search users" },
      { status: 500 }
    );
  }

  return NextResponse.json({ users: data ?? [] });
}

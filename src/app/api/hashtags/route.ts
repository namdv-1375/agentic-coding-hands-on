import { NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";

const PREDEFINED_HASHTAGS = [
  "#Dedicated",
  "#Inspiring",
  "#Creative",
  "#Innovative",
  "#TeamPlayer",
  "#ProblemSolver",
  "#Leadership",
  "#Helpful",
  "#Reliable",
  "#Passionate",
];

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(
    { hashtags: PREDEFINED_HASHTAGS },
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}

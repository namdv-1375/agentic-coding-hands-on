import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { heartToggleSchema } from "@/types/kudos";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: kudosId } = await params;

  const parsed = heartToggleSchema.safeParse({ kudos_id: kudosId });
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid kudos ID" }, { status: 400 });
  }

  const { data: kudos, error: kudosError } = await supabase
    .from("kudos")
    .select("sender_id")
    .eq("id", kudosId)
    .single();

  if (kudosError || !kudos) {
    return NextResponse.json({ error: "Kudos not found" }, { status: 404 });
  }

  if (kudos.sender_id === user.id) {
    return NextResponse.json(
      { error: "Cannot heart your own kudos" },
      { status: 403 }
    );
  }

  const { data: existingHeart } = await supabase
    .from("kudos_hearts")
    .select("id")
    .eq("kudos_id", kudosId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existingHeart) {
    const { error: deleteError } = await supabase
      .from("kudos_hearts")
      .delete()
      .eq("id", existingHeart.id);

    if (deleteError) {
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  } else {
    const { error: insertError } = await supabase
      .from("kudos_hearts")
      .insert({ kudos_id: kudosId, user_id: user.id });

    if (insertError) {
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  }

  const { count } = await supabase
    .from("kudos_hearts")
    .select("*", { count: "exact", head: true })
    .eq("kudos_id", kudosId);

  return NextResponse.json({
    heart_count: count ?? 0,
    is_hearted: !existingHeart,
  });
}

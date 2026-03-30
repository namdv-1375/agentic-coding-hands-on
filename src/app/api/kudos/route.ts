import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { createKudosSchema } from "@/types/kudos";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createKudosSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 }
    );
  }

  const { receiver_id, title, content, is_anonymous, hashtags, image_urls, category } =
    parsed.data;

  const { data: kudos, error: kudosError } = await supabase
    .from("kudos")
    .insert({
      sender_id: user.id,
      receiver_id,
      title,
      content,
      is_anonymous,
      category: category ?? null,
    })
    .select("id, created_at")
    .single();

  if (kudosError || !kudos) {
    return NextResponse.json(
      { error: "Failed to create kudos" },
      { status: 500 }
    );
  }

  if (hashtags.length > 0) {
    const hashtagRows = hashtags.map((hashtag: string) => ({
      kudos_id: kudos.id,
      hashtag,
    }));
    await supabase.from("kudos_hashtags").insert(hashtagRows);
  }

  if (image_urls.length > 0) {
    const imageRows = image_urls.map((url: string, index: number) => ({
      kudos_id: kudos.id,
      image_url: url,
      sort_order: index,
    }));
    await supabase.from("kudos_images").insert(imageRows);
  }

  return NextResponse.json(
    {
      kudos: {
        id: kudos.id,
        title,
        content,
        is_anonymous,
        hashtags,
        images: image_urls,
        created_at: kudos.created_at,
      },
    },
    { status: 201 }
  );
}

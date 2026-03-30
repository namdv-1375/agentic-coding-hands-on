import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../route";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "@/libs/supabase/server";

const mockCreateClient = vi.mocked(createClient);

const validBody = {
  receiver_id: "550e8400-e29b-41d4-a716-446655440000",
  title: "Best teammate ever",
  content: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Thank you!" }] }] },
  is_anonymous: false,
  hashtags: ["#Dedicated"],
  image_urls: [],
};

function createRequest(body: unknown) {
  return new NextRequest("http://localhost/api/kudos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function mockSupabase(user: { id: string } | null, insertError: boolean = false) {
  const mockSingle = vi.fn().mockResolvedValue({
    data: insertError ? null : { id: "kudos-1", created_at: "2026-01-01T00:00:00Z" },
    error: insertError ? { message: "insert failed" } : null,
  });

  mockCreateClient.mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user }, error: null }),
    },
    from: vi.fn().mockReturnValue({
      insert: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({ single: mockSingle }),
      }),
    }),
  } as unknown as Awaited<ReturnType<typeof createClient>>);
}

describe("POST /api/kudos", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 if unauthenticated", async () => {
    mockSupabase(null);
    const response = await POST(createRequest(validBody));
    expect(response.status).toBe(401);
  });

  it("returns 400 for invalid body (missing title)", async () => {
    mockSupabase({ id: "user-1" });
    const response = await POST(
      createRequest({ ...validBody, title: "" })
    );
    expect(response.status).toBe(400);
  });

  it("returns 400 for empty hashtags", async () => {
    mockSupabase({ id: "user-1" });
    const response = await POST(
      createRequest({ ...validBody, hashtags: [] })
    );
    expect(response.status).toBe(400);
  });

  it("returns 201 for valid create", async () => {
    mockSupabase({ id: "user-1" });
    const response = await POST(createRequest(validBody));
    expect(response.status).toBe(201);
    const data = await response.json();
    expect(data.kudos.id).toBe("kudos-1");
    expect(data.kudos.title).toBe("Best teammate ever");
  });

  it("returns 500 on database error", async () => {
    mockSupabase({ id: "user-1" }, true);
    const response = await POST(createRequest(validBody));
    expect(response.status).toBe(500);
  });
});

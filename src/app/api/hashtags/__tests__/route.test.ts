import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET } from "../route";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "@/libs/supabase/server";

const mockCreateClient = vi.mocked(createClient);

function mockAuth(user: { id: string } | null) {
  mockCreateClient.mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user }, error: null }),
    },
  } as unknown as Awaited<ReturnType<typeof createClient>>);
}

describe("GET /api/hashtags", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 if unauthenticated", async () => {
    mockAuth(null);
    const response = await GET();
    expect(response.status).toBe(401);
  });

  it("returns predefined hashtags", async () => {
    mockAuth({ id: "user-1" });
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.hashtags).toBeInstanceOf(Array);
    expect(data.hashtags.length).toBeGreaterThan(0);
    expect(data.hashtags[0]).toMatch(/^#/);
  });

  it("includes Cache-Control header", async () => {
    mockAuth({ id: "user-1" });
    const response = await GET();

    expect(response.headers.get("Cache-Control")).toBe(
      "public, max-age=3600"
    );
  });
});

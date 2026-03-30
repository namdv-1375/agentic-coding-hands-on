import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "../route";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "@/libs/supabase/server";

const mockCreateClient = vi.mocked(createClient);

function createRequest(queryString: string) {
  return new NextRequest(
    new URL(`http://localhost/api/users/search${queryString}`)
  );
}

function mockSupabase(user: { id: string } | null, data: unknown[] = []) {
  const mockSelect = vi.fn().mockReturnValue({
    ilike: vi.fn().mockReturnValue({
      neq: vi.fn().mockReturnValue({
        limit: vi.fn().mockResolvedValue({ data, error: null }),
      }),
    }),
  });

  mockCreateClient.mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user }, error: null }),
    },
    from: vi.fn().mockReturnValue({ select: mockSelect }),
  } as unknown as Awaited<ReturnType<typeof createClient>>);
}

describe("GET /api/users/search", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 if unauthenticated", async () => {
    mockSupabase(null);
    const response = await GET(createRequest("?q=test"));
    expect(response.status).toBe(401);
  });

  it("returns empty array for empty query", async () => {
    mockSupabase({ id: "user-1" });
    const response = await GET(createRequest(""));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.users).toEqual([]);
  });

  it("returns matching users for valid query", async () => {
    const mockUsers = [
      { id: "u2", full_name: "Nguyen Ba Chuc", avatar_url: null, badge: null, title: null, department: "D1", star_count: 0 },
    ];
    mockSupabase({ id: "user-1" }, mockUsers);
    const response = await GET(createRequest("?q=Nguyen"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.users).toEqual(mockUsers);
  });
});

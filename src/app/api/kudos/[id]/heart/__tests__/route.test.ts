import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../route";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "@/libs/supabase/server";

const mockCreateClient = vi.mocked(createClient);

const VALID_KUDOS_ID = "550e8400-e29b-41d4-a716-446655440000";
const USER_ID = "660e8400-e29b-41d4-a716-446655440001";
const OTHER_USER_ID = "770e8400-e29b-41d4-a716-446655440002";

function createRequest() {
  return new NextRequest(
    `http://localhost/api/kudos/${VALID_KUDOS_ID}/heart`,
    { method: "POST" }
  );
}

function createParams(id: string = VALID_KUDOS_ID) {
  return { params: Promise.resolve({ id }) };
}

type MockSupabaseOptions = {
  user: { id: string } | null;
  kudos?: { sender_id: string } | null;
  kudosError?: boolean;
  existingHeart?: { id: string } | null;
  heartCheckError?: boolean;
  insertError?: boolean;
  deleteError?: boolean;
  heartCount?: number;
};

function mockSupabase(options: MockSupabaseOptions) {
  const {
    user,
    kudos = { sender_id: OTHER_USER_ID },
    kudosError = false,
    existingHeart = null,
    heartCheckError = false,
    insertError = false,
    deleteError = false,
    heartCount = 1,
  } = options;

  const mockFrom = vi.fn().mockImplementation((table: string) => {
    if (table === "kudos") {
      return {
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: kudosError ? null : kudos,
              error: kudosError ? { message: "not found" } : null,
            }),
          }),
        }),
      };
    }

    if (table === "kudos_hearts") {
      return {
        select: vi.fn().mockImplementation((_cols: string, opts?: { count?: string; head?: boolean }) => {
          if (opts?.head) {
            return {
              eq: vi.fn().mockResolvedValue({
                count: heartCount,
                error: null,
              }),
            };
          }
          return {
            eq: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                maybeSingle: vi.fn().mockResolvedValue({
                  data: heartCheckError ? null : existingHeart,
                  error: heartCheckError ? { message: "check failed" } : null,
                }),
              }),
            }),
          };
        }),
        insert: vi.fn().mockResolvedValue({
          error: insertError ? { message: "insert failed" } : null,
        }),
        delete: vi.fn().mockReturnValue({
          eq: vi.fn().mockResolvedValue({
            error: deleteError ? { message: "delete failed" } : null,
          }),
        }),
      };
    }

    return {};
  });

  mockCreateClient.mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user }, error: null }),
    },
    from: mockFrom,
  } as unknown as Awaited<ReturnType<typeof createClient>>);
}

describe("POST /api/kudos/[id]/heart", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 if unauthenticated", async () => {
    mockSupabase({ user: null });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(401);
    const data = await response.json();
    expect(data.error).toBe("Unauthorized");
  });

  it("returns 400 for invalid UUID format", async () => {
    mockSupabase({ user: { id: USER_ID } });
    const response = await POST(createRequest(), createParams("not-a-uuid"));
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Invalid kudos ID");
  });

  it("returns 404 when kudos does not exist", async () => {
    mockSupabase({ user: { id: USER_ID }, kudosError: true });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(404);
    const data = await response.json();
    expect(data.error).toBe("Kudos not found");
  });

  it("returns 403 when user attempts to heart their own kudos", async () => {
    mockSupabase({
      user: { id: USER_ID },
      kudos: { sender_id: USER_ID },
    });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(403);
    const data = await response.json();
    expect(data.error).toBe("Cannot heart your own kudos");
  });

  it("returns 200 with is_hearted true when liking", async () => {
    mockSupabase({
      user: { id: USER_ID },
      existingHeart: null,
      heartCount: 1,
    });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.is_hearted).toBe(true);
    expect(data.heart_count).toBe(1);
  });

  it("returns 200 with is_hearted false when unliking", async () => {
    mockSupabase({
      user: { id: USER_ID },
      existingHeart: { id: "heart-1" },
      heartCount: 0,
    });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.is_hearted).toBe(false);
    expect(data.heart_count).toBe(0);
  });

  it("returns 500 on database error during insert", async () => {
    mockSupabase({
      user: { id: USER_ID },
      existingHeart: null,
      insertError: true,
    });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(500);
    const data = await response.json();
    expect(data.error).toBe("Internal server error");
  });

  it("returns 500 on database error during delete", async () => {
    mockSupabase({
      user: { id: USER_ID },
      existingHeart: { id: "heart-1" },
      deleteError: true,
    });
    const response = await POST(createRequest(), createParams());
    expect(response.status).toBe(500);
    const data = await response.json();
    expect(data.error).toBe("Internal server error");
  });
});

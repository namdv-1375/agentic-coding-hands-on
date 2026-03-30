import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest, NextResponse } from "next/server";

const mockGetUser = vi.fn();

vi.mock("@/libs/supabase/middleware", () => ({
  createClient: vi.fn((request: NextRequest) => {
    const supabaseResponse = NextResponse.next({ request });
    return {
      supabase: { auth: { getUser: mockGetUser } },
      supabaseResponse,
    };
  }),
}));

import { middleware, config } from "@/middleware";

function createRequest(path: string): NextRequest {
  return new NextRequest(`http://localhost:3000${path}`);
}

describe("middleware", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects unauthenticated users from protected routes to /login with redirectTo", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null } });

    const response = await middleware(createRequest("/"));
    const location = response.headers.get("location");

    expect(response.status).toBe(307);
    expect(location).toContain("/login");
    expect(location).toContain("redirectTo=%2F");
  });

  it("allows authenticated users to access protected routes", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: "123", email: "test@example.com" } },
    });

    const response = await middleware(createRequest("/"));

    expect(response.status).not.toBe(307);
  });

  it("skips auth check for public routes", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null } });

    const loginResponse = await middleware(createRequest("/login"));
    expect(loginResponse.status).not.toBe(307);

    const callbackResponse = await middleware(
      createRequest("/api/auth/callback")
    );
    expect(callbackResponse.status).not.toBe(307);
  });

  it("exports a matcher config that excludes static assets", () => {
    expect(config.matcher).toBeDefined();
    expect(config.matcher).toEqual(
      expect.arrayContaining([expect.stringContaining("_next/static")])
    );
  });
});

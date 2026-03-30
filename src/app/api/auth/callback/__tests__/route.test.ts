import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const mockExchangeCodeForSession = vi.fn();
const mockCreateServerClient = vi.fn(() => ({
  auth: { exchangeCodeForSession: mockExchangeCodeForSession },
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: (...args: unknown[]) => mockCreateServerClient(...args),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => ({
    getAll: vi.fn(() => []),
    set: vi.fn(),
  })),
}));

import { GET } from "../route";

describe("GET /api/auth/callback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exchanges code for session and redirects to /", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const url = "http://localhost:3000/api/auth/callback?code=test-code";
    const request = new NextRequest(url);
    const response = await GET(request);

    expect(mockExchangeCodeForSession).toHaveBeenCalledWith("test-code");
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/");
  });

  it("redirects to redirectTo param when provided", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const url =
      "http://localhost:3000/api/auth/callback?code=test-code&redirectTo=/dashboard";
    const request = new NextRequest(url);
    const response = await GET(request);

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "http://localhost:3000/dashboard"
    );
  });

  it("redirects to /login with error when code is missing", async () => {
    const url = "http://localhost:3000/api/auth/callback";
    const request = new NextRequest(url);
    const response = await GET(request);

    expect(mockExchangeCodeForSession).not.toHaveBeenCalled();
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "http://localhost:3000/login?error=missing_code"
    );
  });
});

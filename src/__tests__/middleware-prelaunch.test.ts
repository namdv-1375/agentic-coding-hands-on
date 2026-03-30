import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Mock Supabase middleware client
vi.mock("@/libs/supabase/middleware", () => ({
  createClient: () => ({
    supabase: {
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      },
    },
    supabaseResponse: new Response(null, { status: 200 }),
  }),
}));

import { middleware } from "@/middleware";
import { NextRequest } from "next/server";

function createRequest(path: string): NextRequest {
  return new NextRequest(new URL(path, "http://localhost:3000"));
}

describe("Middleware prelaunch redirect", () => {
  const realDateNow = Date.now;

  afterEach(() => {
    vi.unstubAllEnvs();
    global.Date.now = realDateNow;
  });

  describe("Pre-event (before event datetime)", () => {
    beforeEach(() => {
      const futureDate = new Date("2099-12-31T00:00:00Z");
      vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", futureDate.toISOString());
    });

    it("redirects / to /countdown", async () => {
      const response = await middleware(createRequest("/"));
      expect(response.status).toBe(307);
      expect(new URL(response.headers.get("location")!).pathname).toBe(
        "/countdown",
      );
    });

    it("does NOT redirect /login", async () => {
      const response = await middleware(createRequest("/login"));
      expect(response.status).not.toBe(307);
    });

    it("does NOT redirect /api/auth/callback", async () => {
      const response = await middleware(createRequest("/api/auth/callback"));
      expect(response.status).not.toBe(307);
    });
  });

  describe("Post-event (after event datetime)", () => {
    beforeEach(() => {
      const pastDate = new Date("2020-01-01T00:00:00Z");
      vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", pastDate.toISOString());
    });

    it("redirects /countdown to /", async () => {
      const response = await middleware(createRequest("/countdown"));
      expect(response.status).toBe(307);
      expect(new URL(response.headers.get("location")!).pathname).toBe("/");
    });

    it("does NOT redirect / to /countdown", async () => {
      const response = await middleware(createRequest("/"));
      // Should not redirect to /countdown — event is over
      const location = response.headers.get("location");
      if (location) {
        expect(new URL(location).pathname).not.toBe("/countdown");
      }
    });
  });
});

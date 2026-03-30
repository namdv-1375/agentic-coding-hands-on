import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../route";

vi.mock("@/libs/supabase/server", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "@/libs/supabase/server";

const mockCreateClient = vi.mocked(createClient);

function createUploadRequest(file: File | null) {
  const formData = new FormData();
  if (file) formData.append("file", file);
  return new NextRequest("http://localhost/api/upload", {
    method: "POST",
    body: formData,
  });
}

function mockSupabase(user: { id: string } | null, uploadError: boolean = false) {
  mockCreateClient.mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user }, error: null }),
    },
    storage: {
      from: vi.fn().mockReturnValue({
        upload: vi.fn().mockResolvedValue({
          error: uploadError ? { message: "fail" } : null,
        }),
        getPublicUrl: vi.fn().mockReturnValue({
          data: { publicUrl: "https://storage.example.com/test.jpg" },
        }),
      }),
    },
  } as unknown as Awaited<ReturnType<typeof createClient>>);
}

describe("POST /api/upload", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 if unauthenticated", async () => {
    mockSupabase(null);
    const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
    const response = await POST(createUploadRequest(file));
    expect(response.status).toBe(401);
  });

  it("returns 400 for invalid file type", async () => {
    mockSupabase({ id: "user-1" });
    const file = new File(["test"], "test.txt", { type: "text/plain" });
    const response = await POST(createUploadRequest(file));
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toContain("Invalid file type");
  });

  it("returns 400 for no file", async () => {
    mockSupabase({ id: "user-1" });
    const response = await POST(createUploadRequest(null));
    expect(response.status).toBe(400);
  });

  it("returns 201 with URL for valid upload", async () => {
    mockSupabase({ id: "user-1" });
    const file = new File(["test"], "photo.jpg", { type: "image/jpeg" });
    const response = await POST(createUploadRequest(file));
    expect(response.status).toBe(201);
    const data = await response.json();
    expect(data.url).toContain("https://");
  });

  it("returns 500 on upload failure", async () => {
    mockSupabase({ id: "user-1" }, true);
    const file = new File(["test"], "photo.jpg", { type: "image/jpeg" });
    const response = await POST(createUploadRequest(file));
    expect(response.status).toBe(500);
  });
});

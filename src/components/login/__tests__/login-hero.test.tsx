import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginHero } from "../login-hero";

vi.mock("@/libs/supabase/client", () => ({
  createClient: () => ({
    auth: { signInWithOAuth: vi.fn().mockResolvedValue({ error: null }) },
  }),
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("LoginHero", () => {
  it("renders key visual image with correct alt text", () => {
    render(<LoginHero />);
    expect(
      screen.getByAltText("ROOT FURTHER - Sun Annual Awards 2025")
    ).toBeInTheDocument();
  });

  it("renders descriptive content text", () => {
    render(<LoginHero />);
    expect(screen.getByText(/hành trình/i)).toBeInTheDocument();
  });

  it("renders LoginButton", () => {
    render(<LoginHero />);
    expect(
      screen.getByRole("button", { name: /login with google/i })
    ).toBeInTheDocument();
  });

  it("renders ErrorMessage when error prop is passed", () => {
    render(<LoginHero error="access_denied" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

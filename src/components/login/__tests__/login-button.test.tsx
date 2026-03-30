import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LoginButton } from "../login-button";

const mockSignInWithOAuth = vi.fn();

vi.mock("@/libs/supabase/client", () => ({
  createClient: () => ({
    auth: { signInWithOAuth: mockSignInWithOAuth },
  }),
}));

describe("LoginButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSignInWithOAuth.mockResolvedValue({ error: null });
  });

  it("renders with Google icon and 'LOGIN With Google' text", () => {
    render(<LoginButton />);
    expect(
      screen.getByRole("button", { name: /login with google/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("google-icon")).toBeInTheDocument();
  });

  it("calls signInWithOAuth with google provider and redirectTo on click", async () => {
    render(<LoginButton />);
    fireEvent.click(
      screen.getByRole("button", { name: /login with google/i })
    );

    expect(mockSignInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: expect.stringContaining("/api/auth/callback"),
      },
    });
  });

  it("shows loading spinner and aria-busy during OAuth redirect", async () => {
    mockSignInWithOAuth.mockReturnValue(new Promise(() => {}));
    render(<LoginButton />);

    fireEvent.click(
      screen.getByRole("button", { name: /login with google/i })
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("loading-spinner")).toBeInTheDocument();
  });

  it("applies disabled styles when disabled prop is true", () => {
    render(<LoginButton disabled />);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });
});

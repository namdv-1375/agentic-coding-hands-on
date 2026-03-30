import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ErrorMessage } from "../error-message";

describe("ErrorMessage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders error text with role=alert when error prop is provided", () => {
    render(<ErrorMessage error="access_denied" />);

    const alert = screen.getByRole("alert");
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveAttribute("aria-live", "assertive");
    expect(screen.getByTestId("error-icon")).toBeInTheDocument();
  });

  it("auto-dismisses after 10 seconds", async () => {
    render(<ErrorMessage error="access_denied" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("is hidden when error prop is null/undefined", () => {
    const { container } = render(<ErrorMessage error={null} />);
    expect(container.innerHTML).toBe("");
  });

  it("dismisses on click", () => {
    render(<ErrorMessage error="access_denied" />);
    fireEvent.click(screen.getByRole("alert"));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

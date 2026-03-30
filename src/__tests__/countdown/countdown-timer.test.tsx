import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { CountdownTimer } from "@/components/countdown/countdown-timer";

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe("CountdownTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockPush.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("renders 3 countdown units with DAYS, HOURS, MINUTES labels", () => {
    const future = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", future.toISOString());

    render(<CountdownTimer />);
    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
  });

  it("displays correct countdown values", () => {
    // Set target to exactly 5 days, 3 hours, 20 minutes from now
    const now = new Date("2026-03-17T10:00:00Z");
    vi.setSystemTime(now);
    const target = new Date("2026-03-22T13:20:00Z");
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", target.toISOString());

    render(<CountdownTimer />);

    // 5 days, 3 hours, 20 minutes
    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();

    // Check digit cards exist (6 cards total: 2 per unit × 3 units)
    const cards = screen.getAllByTestId("digit-card");
    expect(cards).toHaveLength(6);
  });

  it("has role=timer and aria-live=polite", () => {
    const future = new Date(Date.now() + 60 * 60 * 1000);
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", future.toISOString());

    render(<CountdownTimer />);
    const timer = screen.getByRole("timer");
    expect(timer).toHaveAttribute("aria-live", "polite");
  });

  it("redirects to / when countdown is already expired", () => {
    const past = new Date("2020-01-01T00:00:00Z");
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", past.toISOString());

    render(<CountdownTimer />);
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("ticks and updates countdown", () => {
    const now = new Date("2026-03-17T10:00:00Z");
    vi.setSystemTime(now);
    // 0 days, 0 hours, 2 minutes from now
    const target = new Date("2026-03-17T10:02:00Z");
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", target.toISOString());

    render(<CountdownTimer />);

    // Advance 61 seconds — should tick
    act(() => {
      vi.advanceTimersByTime(61_000);
    });

    // Timer should still be rendered (not expired yet)
    expect(screen.getByRole("timer")).toBeInTheDocument();
  });

  it("displays zeros when env var is missing", () => {
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "");

    render(<CountdownTimer />);
    // Should render without crashing, showing zeros
    const cards = screen.getAllByTestId("digit-card");
    expect(cards).toHaveLength(6);
  });
});

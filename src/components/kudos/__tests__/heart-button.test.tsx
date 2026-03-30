import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { HeartButton } from "../heart-button";

const defaultProps = {
  kudosId: "test-kudos-id",
  initialCount: 0,
  initialHearted: false,
};

function mockFetchSuccess(response: { heart_count: number; is_hearted: boolean }) {
  return vi.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(response),
  } as Response);
}

function mockFetchFailure() {
  return vi.spyOn(global, "fetch").mockResolvedValue({
    ok: false,
    json: () => Promise.resolve({ error: "Failed" }),
  } as Response);
}

describe("HeartButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // --- Rendering Tests ---

  it("renders count in Vietnamese format (1000 -> '1.000')", () => {
    render(<HeartButton {...defaultProps} initialCount={1000} />);
    expect(screen.getByText("1.000")).toBeInTheDocument();
  });

  it("renders count '0' for zero hearts", () => {
    render(<HeartButton {...defaultProps} initialCount={0} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("shows outline HeartIcon when not hearted", () => {
    render(<HeartButton {...defaultProps} initialHearted={false} />);
    expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("heart-filled-icon")).not.toBeInTheDocument();
  });

  it("shows filled HeartFilledIcon when hearted", () => {
    render(<HeartButton {...defaultProps} initialHearted={true} />);
    expect(screen.getByTestId("heart-filled-icon")).toBeInTheDocument();
    expect(screen.queryByTestId("heart-icon")).not.toBeInTheDocument();
  });

  // --- Interaction Tests ---

  it("click toggles to filled icon and increments count (optimistic)", () => {
    mockFetchSuccess({ heart_count: 1, is_hearted: true });
    render(<HeartButton {...defaultProps} initialCount={0} initialHearted={false} />);

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByTestId("heart-filled-icon")).toBeInTheDocument();
  });

  it("click on hearted toggles to outline icon and decrements count", () => {
    mockFetchSuccess({ heart_count: 0, is_hearted: false });
    render(<HeartButton {...defaultProps} initialCount={1} initialHearted={true} />);

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
  });

  it("button is disabled when isOwnKudos", () => {
    render(<HeartButton {...defaultProps} isOwnKudos={true} />);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("click on disabled button does not change count or call fetch", () => {
    const fetchSpy = mockFetchSuccess({ heart_count: 1, is_hearted: true });
    render(<HeartButton {...defaultProps} initialCount={5} isOwnKudos={true} />);

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("5")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  // --- Accessibility Tests ---

  it("aria-pressed is false when not hearted", () => {
    render(<HeartButton {...defaultProps} initialHearted={false} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("aria-pressed is true when hearted", () => {
    render(<HeartButton {...defaultProps} initialHearted={true} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("aria-label includes formatted count", () => {
    render(<HeartButton {...defaultProps} initialCount={1000} />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-label",
      "Heart this kudos (1.000 hearts)"
    );
  });

  // --- Error & Edge Case Tests ---

  it("reverts on API error and shows toast", async () => {
    mockFetchFailure();
    render(<HeartButton {...defaultProps} initialCount={5} initialHearted={false} />);

    fireEvent.click(screen.getByRole("button"));

    // Optimistic: count is 6, filled icon
    expect(screen.getByText("6")).toBeInTheDocument();
    expect(screen.getByTestId("heart-filled-icon")).toBeInTheDocument();

    // Wait for debounce + fetch to resolve and revert
    await waitFor(() => {
      expect(screen.getByText("5")).toBeInTheDocument();
      expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
    });

    // Toast should be visible
    await waitFor(() => {
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  it("debounce: rapid clicks send only 1 fetch call after 200ms", async () => {
    vi.useFakeTimers();
    const fetchSpy = mockFetchSuccess({ heart_count: 1, is_hearted: true });
    render(<HeartButton {...defaultProps} initialCount={0} initialHearted={false} />);

    // Click 5 times rapidly
    const button = screen.getByRole("button");
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    // Before debounce: no fetch call yet
    expect(fetchSpy).not.toHaveBeenCalled();

    // Advance past debounce (200ms)
    await vi.advanceTimersByTimeAsync(200);

    // Only 1 fetch call
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it("each rapid click updates UI immediately (no visual lag)", () => {
    vi.useFakeTimers();
    mockFetchSuccess({ heart_count: 1, is_hearted: true });
    render(<HeartButton {...defaultProps} initialCount={0} initialHearted={false} />);

    const button = screen.getByRole("button");

    // Click 1: 0 -> 1 (like)
    fireEvent.click(button);
    expect(screen.getByText("1")).toBeInTheDocument();

    // Click 2: 1 -> 0 (unlike)
    fireEvent.click(button);
    expect(screen.getByText("0")).toBeInTheDocument();

    // Click 3: 0 -> 1 (like)
    fireEvent.click(button);
    expect(screen.getByText("1")).toBeInTheDocument();

    vi.useRealTimers();
  });
});

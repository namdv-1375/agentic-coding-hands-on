import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Countdown } from "../countdown";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

describe("Countdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("displays correct days/hours/minutes for a future event", () => {
    vi.setSystemTime(new Date("2025-12-24T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    const digitBoxes = screen.getAllByTestId("countdown-digit");
    expect(digitBoxes).toHaveLength(6);
    // 2 days = "0" "2", 0 hours = "0" "0", 0 minutes = "0" "0"
    expect(digitBoxes[0]).toHaveTextContent("0");
    expect(digitBoxes[1]).toHaveTextContent("2");
    expect(digitBoxes[2]).toHaveTextContent("0");
    expect(digitBoxes[3]).toHaveTextContent("0");
    expect(digitBoxes[4]).toHaveTextContent("0");
    expect(digitBoxes[5]).toHaveTextContent("0");
  });

  it('shows "00" for all values when event has passed', () => {
    vi.setSystemTime(new Date("2025-12-27T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    const digitBoxes = screen.getAllByTestId("countdown-digit");
    digitBoxes.forEach((box) => {
      expect(box).toHaveTextContent("0");
    });
  });

  it('hides "Comming soon" label when event has passed', () => {
    vi.setSystemTime(new Date("2025-12-27T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    expect(screen.queryByText("Comming soon")).not.toBeInTheDocument();
  });

  it('shows "Comming soon" label when event is in the future', () => {
    vi.setSystemTime(new Date("2025-12-24T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    expect(screen.getByText("Comming soon")).toBeInTheDocument();
  });

  it("handles missing env var gracefully", () => {
    vi.setSystemTime(new Date("2025-12-24T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "");

    render(<Countdown locale="vi" />);

    const digitBoxes = screen.getAllByTestId("countdown-digit");
    digitBoxes.forEach((box) => {
      expect(box).toHaveTextContent("0");
    });
  });

  it("shows 00:00:00 at exactly event time", () => {
    vi.setSystemTime(new Date("2025-12-26T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    const digitBoxes = screen.getAllByTestId("countdown-digit");
    digitBoxes.forEach((box) => {
      expect(box).toHaveTextContent("0");
    });
  });

  it("renders event info", () => {
    vi.setSystemTime(new Date("2025-12-24T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    expect(screen.getByText("26/12/2025")).toBeInTheDocument();
    expect(screen.getByText("Âu Cơ Art Center")).toBeInTheDocument();
  });

  it("has correct ARIA attributes for accessibility", () => {
    vi.setSystemTime(new Date("2025-12-24T18:00:00+07:00"));
    vi.stubEnv("NEXT_PUBLIC_EVENT_DATETIME", "2025-12-26T18:00:00+07:00");

    render(<Countdown locale="vi" />);

    const countdown = screen.getByLabelText("Countdown to event");
    expect(countdown).toHaveAttribute("aria-live", "polite");
  });
});

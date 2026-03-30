import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { DigitCard } from "@/components/countdown/digit-card";

describe("DigitCard", () => {
  it("renders the digit", () => {
    render(<DigitCard digit="5" />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders a card container with data-testid", () => {
    render(<DigitCard digit="0" />);
    expect(screen.getByTestId("digit-card")).toBeInTheDocument();
  });

  it("accepts digits 0-9", () => {
    for (let i = 0; i <= 9; i++) {
      const { unmount } = render(<DigitCard digit={String(i)} />);
      expect(screen.getByText(String(i))).toBeInTheDocument();
      unmount();
    }
  });
});

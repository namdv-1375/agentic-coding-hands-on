import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CountdownUnit } from "@/components/countdown/countdown-unit";

describe("CountdownUnit", () => {
  it("renders two digit cards for a single-digit value", () => {
    render(<CountdownUnit value={5} label="HOURS" />);
    const cards = screen.getAllByTestId("digit-card");
    expect(cards).toHaveLength(2);
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders two digit cards for a double-digit value", () => {
    render(<CountdownUnit value={23} label="DAYS" />);
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("renders value 0 as 00", () => {
    render(<CountdownUnit value={0} label="MINUTES" />);
    const zeros = screen.getAllByText("0");
    expect(zeros).toHaveLength(2);
  });

  it("displays the label", () => {
    render(<CountdownUnit value={12} label="DAYS" />);
    expect(screen.getByText("DAYS")).toBeInTheDocument();
  });
});

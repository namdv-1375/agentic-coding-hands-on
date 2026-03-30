import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AwardsSection } from "../awards-section";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => (
    <img {...props} src={props.src as string} />
  ),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
  } & Record<string, unknown>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

describe("AwardsSection", () => {
  it("renders section caption", () => {
    render(<AwardsSection locale="vi" />);
    expect(screen.getByText("Sun* annual awards 2025")).toBeInTheDocument();
  });

  it("renders section title", () => {
    render(<AwardsSection locale="vi" />);
    expect(screen.getByText("Hệ thống giải thưởng")).toBeInTheDocument();
  });

  it("renders exactly 6 award cards", () => {
    render(<AwardsSection locale="vi" />);
    const cards = screen.getAllByTestId("award-card");
    expect(cards).toHaveLength(6);
  });

  it("renders all award names", () => {
    render(<AwardsSection locale="vi" />);
    expect(screen.getByText("Top Talent")).toBeInTheDocument();
    expect(screen.getByText("Top Project")).toBeInTheDocument();
    expect(screen.getByText("Top Project Leader")).toBeInTheDocument();
    expect(screen.getByText("Best Manager")).toBeInTheDocument();
    expect(screen.getByText("Signature 2025 - Creator")).toBeInTheDocument();
    expect(screen.getByText("MVP")).toBeInTheDocument();
  });
});

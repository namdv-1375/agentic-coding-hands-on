import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CTAButtons } from "../cta-buttons";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

describe("CTAButtons", () => {
  it('renders "ABOUT AWARDS" as primary filled button', () => {
    render(<CTAButtons locale="vi" />);
    const btn = screen.getByText("ABOUT AWARDS").closest("a");
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("href", "/awards-information");
  });

  it('renders "ABOUT KUDOS" as outline button', () => {
    render(<CTAButtons locale="vi" />);
    const btn = screen.getByText("ABOUT KUDOS").closest("a");
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("href", "/sun-kudos");
  });

  it("renders ArrowUpRightIcon in both buttons", () => {
    render(<CTAButtons locale="vi" />);
    const icons = screen.getAllByTestId("arrow-up-right-icon");
    expect(icons).toHaveLength(2);
  });
});

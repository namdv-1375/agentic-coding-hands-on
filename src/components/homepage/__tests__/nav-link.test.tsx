import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { NavLink } from "../nav-link";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
  } & Record<string, unknown>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("NavLink", () => {
  it("renders label with correct text", () => {
    render(<NavLink href="/about" label="About SAA 2025" isActive={false} />);
    expect(screen.getByText("About SAA 2025")).toBeInTheDocument();
  });

  it("applies normal state styling when not active", () => {
    render(<NavLink href="/about" label="About SAA 2025" isActive={false} />);
    const link = screen.getByText("About SAA 2025").closest("a");
    expect(link).not.toHaveAttribute("data-active", "true");
  });

  it("applies selected state styling when active", () => {
    render(<NavLink href="/" label="About SAA 2025" isActive />);
    const link = screen.getByText("About SAA 2025").closest("a");
    expect(link).toHaveAttribute("data-active", "true");
  });

  it("links to correct href", () => {
    render(<NavLink href="/awards-information" label="Awards" isActive={false} />);
    const link = screen.getByText("Awards").closest("a");
    expect(link).toHaveAttribute("href", "/awards-information");
  });
});

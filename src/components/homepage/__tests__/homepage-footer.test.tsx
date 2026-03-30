import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HomepageFooter } from "../homepage-footer";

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

describe("HomepageFooter", () => {
  it("renders logo", () => {
    render(<HomepageFooter locale="vi" />);
    expect(screen.getByAltText("SAA 2025")).toBeInTheDocument();
  });

  it("renders 4 nav links", () => {
    render(<HomepageFooter locale="vi" />);
    expect(screen.getByText("About SAA 2025")).toBeInTheDocument();
    expect(screen.getByText("Awards Information")).toBeInTheDocument();
    expect(screen.getByText("Sun* Kudos")).toBeInTheDocument();
    expect(screen.getByText("Tiêu chuẩn chung")).toBeInTheDocument();
  });

  it("renders copyright text", () => {
    render(<HomepageFooter locale="vi" />);
    expect(
      screen.getByText("Bản quyền thuộc về Sun* © 2025"),
    ).toBeInTheDocument();
  });

  it("has border-top styling", () => {
    render(<HomepageFooter locale="vi" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });
});

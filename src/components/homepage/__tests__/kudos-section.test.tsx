import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { KudosSection } from "../kudos-section";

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

describe("KudosSection", () => {
  it('renders "Phong trào ghi nhận" label', () => {
    render(<KudosSection locale="vi" />);
    expect(screen.getByText("Phong trào ghi nhận")).toBeInTheDocument();
  });

  it('renders "ĐIỂM MỚI CỦA SAA 2025" subtitle', () => {
    render(<KudosSection locale="vi" />);
    expect(screen.getByText("ĐIỂM MỚI CỦA SAA 2025")).toBeInTheDocument();
  });

  it('renders "Sun* Kudos" title', () => {
    render(<KudosSection locale="vi" />);
    expect(screen.getByText("Sun* Kudos")).toBeInTheDocument();
  });

  it('renders "Chi tiết" button linking to Sun* Kudos page', () => {
    render(<KudosSection locale="vi" />);
    const btn = screen.getByText("Chi tiết").closest("a");
    expect(btn).toHaveAttribute("href", "/sun-kudos");
  });

  it("renders description text", () => {
    render(<KudosSection locale="vi" />);
    expect(screen.getByText(/Sun\* Kudos là chương trình/)).toBeInTheDocument();
  });
});

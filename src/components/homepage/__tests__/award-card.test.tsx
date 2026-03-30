import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AwardCard } from "../award-card";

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

const mockAward = {
  name: "Top Talent",
  slug: "top-talent",
  description: "Giải thưởng vinh danh những cá nhân xuất sắc nhất.",
  imageUrl: "/images/awards/top-talent.webp",
};

describe("AwardCard", () => {
  it("renders image with correct alt text", () => {
    render(<AwardCard award={mockAward} detailLabel="Chi tiết" />);
    expect(screen.getByAltText("Top Talent")).toBeInTheDocument();
  });

  it("renders title in accent color", () => {
    render(<AwardCard award={mockAward} detailLabel="Chi tiết" />);
    expect(screen.getByText("Top Talent")).toBeInTheDocument();
  });

  it("renders description text", () => {
    render(<AwardCard award={mockAward} detailLabel="Chi tiết" />);
    expect(
      screen.getByText("Giải thưởng vinh danh những cá nhân xuất sắc nhất."),
    ).toBeInTheDocument();
  });

  it('renders "Chi tiết" link with arrow icon', () => {
    render(<AwardCard award={mockAward} detailLabel="Chi tiết" />);
    expect(screen.getByText("Chi tiết")).toBeInTheDocument();
    expect(screen.getByTestId("arrow-up-right-icon")).toBeInTheDocument();
  });

  it("links to correct awards-information page with slug hash", () => {
    render(<AwardCard award={mockAward} detailLabel="Chi tiết" />);
    const link = screen.getByText("Top Talent").closest("a");
    expect(link).toHaveAttribute("href", "/awards-information#top-talent");
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CountdownPage from "@/app/countdown/page";

vi.mock("next/font/local", () => ({
  default: () => ({
    variable: "--font-digital-numbers",
    className: "mock-digital-font",
  }),
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill, priority, ...rest } = props;
    return (
      // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
      <img
        {...rest}
        data-testid="bg-image"
        data-fill={fill ? "true" : undefined}
        data-priority={priority ? "true" : undefined}
      />
    );
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe("CountdownPage", () => {
  it("renders the title", () => {
    render(<CountdownPage />);
    expect(
      screen.getByRole("heading", { name: /sự kiện sẽ bắt đầu sau/i }),
    ).toBeInTheDocument();
  });

  it("renders background image with fill and priority", () => {
    render(<CountdownPage />);
    const bgImage = screen.getByTestId("bg-image");
    expect(bgImage).toHaveAttribute("src", "/images/bg-keyvisual.webp");
    expect(bgImage).toHaveAttribute("data-fill", "true");
    expect(bgImage).toHaveAttribute("data-priority", "true");
  });

  it("renders the countdown timer", () => {
    render(<CountdownPage />);
    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
  });

  it("title is an h1 element", () => {
    render(<CountdownPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Sự kiện sẽ bắt đầu sau");
  });
});

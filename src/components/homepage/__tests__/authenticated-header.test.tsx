import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuthenticatedHeader } from "../authenticated-header";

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

vi.mock("@/components/layout/language-selector", () => ({
  LanguageSelector: () => <div data-testid="language-selector">VN</div>,
}));

const mockPathname = vi.fn(() => "/");
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

describe("AuthenticatedHeader", () => {
  it("renders logo, nav links, and controls", () => {
    render(
      <AuthenticatedHeader locale="vi" onLocaleChange={() => {}} />,
    );

    expect(screen.getByAltText("SAA 2025")).toBeInTheDocument();
    expect(screen.getByText("About SAA 2025")).toBeInTheDocument();
    expect(screen.getByText("Awards Information")).toBeInTheDocument();
    expect(screen.getByText("Sun* Kudos")).toBeInTheDocument();
    expect(screen.getByTestId("bell-icon")).toBeInTheDocument();
    expect(screen.getByTestId("language-selector")).toBeInTheDocument();
    expect(screen.getByTestId("user-avatar-icon")).toBeInTheDocument();
  });

  it("highlights the active nav link based on pathname", () => {
    mockPathname.mockReturnValue("/");

    render(
      <AuthenticatedHeader locale="vi" onLocaleChange={() => {}} />,
    );

    const aboutLink = screen.getByText("About SAA 2025").closest("a");
    expect(aboutLink).toHaveAttribute("data-active", "true");
  });

  it("has correct ARIA navigation attributes", () => {
    render(
      <AuthenticatedHeader locale="vi" onLocaleChange={() => {}} />,
    );

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav).toBeInTheDocument();
  });

  it("renders notification bell with badge", () => {
    render(
      <AuthenticatedHeader locale="vi" onLocaleChange={() => {}} />,
    );

    const bell = screen.getByLabelText("Notifications");
    expect(bell).toBeInTheDocument();
    expect(screen.getByTestId("notification-badge")).toBeInTheDocument();
  });
});

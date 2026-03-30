import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "../header";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("Header", () => {
  it("renders logo with correct alt text", () => {
    render(<Header />);
    expect(screen.getByAltText("Sun Annual Awards 2025")).toBeInTheDocument();
  });

  it("renders language selector placeholder", () => {
    render(<Header />);
    expect(screen.getByTestId("language-selector-slot")).toBeInTheDocument();
  });
});

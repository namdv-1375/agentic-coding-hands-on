import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WidgetButton } from "../widget-button";

describe("WidgetButton", () => {
  it("renders with pencil icon and SAA icon", () => {
    render(<WidgetButton />);
    expect(screen.getByTestId("pencil-icon")).toBeInTheDocument();
    expect(screen.getByTestId("saa-mini-icon")).toBeInTheDocument();
  });

  it('has aria-label="Quick actions"', () => {
    render(<WidgetButton />);
    expect(screen.getByLabelText("Quick actions")).toBeInTheDocument();
  });

  it("renders separator between icons", () => {
    render(<WidgetButton />);
    expect(screen.getByText("/")).toBeInTheDocument();
  });

  it("is clickable", () => {
    render(<WidgetButton />);
    const button = screen.getByLabelText("Quick actions");
    fireEvent.click(button);
    expect(button).toBeInTheDocument();
  });
});

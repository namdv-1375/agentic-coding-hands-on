import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageSelector } from "../language-selector";

// Mock document.cookie
beforeEach(() => {
  Object.defineProperty(document, "cookie", {
    writable: true,
    value: "",
  });
});

describe("LanguageSelector", () => {
  it("renders with current language label and flag", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    expect(screen.getByText("VN")).toBeInTheDocument();
  });

  it("opens dropdown on click with aria-expanded true", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    const trigger = screen.getByRole("button", { name: /select language/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("closes on Escape key", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    const trigger = screen.getByRole("button", { name: /select language/i });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  // T003: Updated option finder from /english/i to short code
  it("selects a language and calls onLocaleChange", () => {
    const onLocaleChange = vi.fn();
    render(<LanguageSelector locale="vi" onLocaleChange={onLocaleChange} />);

    fireEvent.click(screen.getByRole("button", { name: /select language/i }));
    const options = screen.getAllByRole("option");
    const enOption = options.find((opt) => opt.textContent?.includes("EN"));
    expect(enOption).toBeDefined();
    fireEvent.click(enOption!);

    expect(onLocaleChange).toHaveBeenCalledWith("en");
  });

  // T004: Updated aria-selected check from /tiếng việt/i to short code
  it("has correct aria attributes on dropdown and options", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    const trigger = screen.getByRole("button", { name: /select language/i });
    expect(trigger).toHaveAttribute("aria-haspopup", "listbox");

    fireEvent.click(trigger);
    const listbox = screen.getByRole("listbox");
    expect(listbox).toBeInTheDocument();

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(2);

    const vnOption = options.find((opt) => opt.textContent?.includes("VN"));
    expect(vnOption).toHaveAttribute("aria-selected", "true");
  });

  // T005: Dropdown shows short codes, not full names
  it("displays short language codes in dropdown items", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const options = screen.getAllByRole("option");
    expect(options[0].textContent).toContain("VN");
    expect(options[1].textContent).toContain("EN");
    expect(options[0].textContent).not.toContain("Tiếng Việt");
    expect(options[1].textContent).not.toContain("English");
  });

  // T006: Selected item has gold-tinted background
  it("highlights selected item with gold-tinted background", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const options = screen.getAllByRole("option");
    const vnOption = options[0];
    expect(vnOption.className).toContain("bg-[rgba(255,234,158,0.2)]");
  });

  // T007: Reselect guard — clicking selected locale doesn't call onLocaleChange
  it("closes without locale change when clicking already-selected language", () => {
    const onLocaleChange = vi.fn();
    render(<LanguageSelector locale="vi" onLocaleChange={onLocaleChange} />);

    fireEvent.click(screen.getByRole("button", { name: /select language/i }));
    const options = screen.getAllByRole("option");
    const vnOption = options.find((opt) => opt.textContent?.includes("VN"));
    fireEvent.click(vnOption!);

    expect(onLocaleChange).not.toHaveBeenCalled();
  });

  // T008: ArrowDown moves focus to next option
  it("moves focus to next option on ArrowDown", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");

    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    expect(document.activeElement).toBe(options[1]);
  });

  // T009: ArrowUp moves focus to previous option (wraps)
  it("moves focus to previous option on ArrowUp with wrap", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");

    // Focus is on first option (VN selected), ArrowUp should wrap to last
    fireEvent.keyDown(listbox, { key: "ArrowUp" });
    expect(document.activeElement).toBe(options[1]);
  });

  // T010: Enter on focused option selects it
  it("selects focused option on Enter key", () => {
    const onLocaleChange = vi.fn();
    render(<LanguageSelector locale="vi" onLocaleChange={onLocaleChange} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    fireEvent.keyDown(listbox, { key: "Enter" });

    expect(onLocaleChange).toHaveBeenCalledWith("en");
  });

  // T011: Tab closes dropdown
  it("closes dropdown on Tab key", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    const trigger = screen.getByRole("button", { name: /select language/i });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "Tab" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  // T012: Opening dropdown focuses selected option
  it("focuses the selected option when dropdown opens", () => {
    render(<LanguageSelector locale="vi" onLocaleChange={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /select language/i }));

    const options = screen.getAllByRole("option");
    const vnOption = options[0];
    expect(document.activeElement).toBe(vnOption);
  });
});

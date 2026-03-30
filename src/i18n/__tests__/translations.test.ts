import { describe, it, expect } from "vitest";
import { getTranslations } from "../translations";

const REQUIRED_KEYS = [
  "hero.title",
  "hero.description",
  "login.button",
  "footer.copyright",
  "error.loginFailed",
] as const;

describe("translations", () => {
  it("exports VN translations with all required keys", () => {
    const t = getTranslations("vi");
    for (const key of REQUIRED_KEYS) {
      expect(t[key]).toBeDefined();
      expect(t[key]).not.toBe("");
    }
  });

  it("exports EN translations with all required keys", () => {
    const t = getTranslations("en");
    for (const key of REQUIRED_KEYS) {
      expect(t[key]).toBeDefined();
      expect(t[key]).not.toBe("");
    }
  });

  it("returns correct Vietnamese strings", () => {
    const t = getTranslations("vi");
    expect(t["hero.title"]).toContain("SAA 2025");
    expect(t["login.button"]).toBe("LOGIN With Google");
    expect(t["footer.copyright"]).toContain("Sun*");
    expect(t["error.loginFailed"]).toContain("thất bại");
  });

  it("returns correct English strings", () => {
    const t = getTranslations("en");
    expect(t["hero.title"]).toContain("SAA 2025");
    expect(t["login.button"]).toBe("LOGIN With Google");
    expect(t["footer.copyright"]).toContain("Sun*");
    expect(t["error.loginFailed"]).toContain("failed");
  });
});

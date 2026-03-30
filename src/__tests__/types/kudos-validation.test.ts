import { describe, it, expect } from "vitest";
import { createKudosSchema, heartToggleSchema } from "@/types/kudos";

describe("createKudosSchema", () => {
  const validContent = {
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text: "Thank you!" }] }],
  };

  const validInput = {
    receiver_id: "550e8400-e29b-41d4-a716-446655440000",
    title: "Best teammate ever",
    content: validContent,
    is_anonymous: false,
    hashtags: ["#Dedicated", "#TeamPlayer"],
    image_urls: [],
  };

  it("accepts valid input", () => {
    const result = createKudosSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  it("accepts valid input with images and category", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      image_urls: ["https://example.com/image1.jpg"],
      category: "IDOL GIOI TRE",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid receiver_id (not UUID)", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      receiver_id: "not-a-uuid",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty title", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      title: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects title longer than 100 characters", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      title: "a".repeat(101),
    });
    expect(result.success).toBe(false);
  });

  it("accepts title at exactly 100 characters", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      title: "a".repeat(100),
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty hashtags array", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      hashtags: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects more than 5 hashtags", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      hashtags: ["#a", "#b", "#c", "#d", "#e", "#f"],
    });
    expect(result.success).toBe(false);
  });

  it("rejects more than 5 images", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      image_urls: [
        "https://example.com/1.jpg",
        "https://example.com/2.jpg",
        "https://example.com/3.jpg",
        "https://example.com/4.jpg",
        "https://example.com/5.jpg",
        "https://example.com/6.jpg",
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid image URLs", () => {
    const result = createKudosSchema.safeParse({
      ...validInput,
      image_urls: ["not-a-url"],
    });
    expect(result.success).toBe(false);
  });

  it("defaults image_urls to empty array when omitted", () => {
    const { image_urls, ...inputWithoutImages } = validInput;
    const result = createKudosSchema.safeParse(inputWithoutImages);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.image_urls).toEqual([]);
    }
  });

  it("defaults is_anonymous to false when omitted", () => {
    const { is_anonymous, ...inputWithoutAnonymous } = validInput;
    const result = createKudosSchema.safeParse(inputWithoutAnonymous);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.is_anonymous).toBe(false);
    }
  });

  it("rejects missing required fields", () => {
    const result = createKudosSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});

describe("heartToggleSchema", () => {
  it("accepts valid UUID", () => {
    const result = heartToggleSchema.safeParse({
      kudos_id: "550e8400-e29b-41d4-a716-446655440000",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const result = heartToggleSchema.safeParse({
      kudos_id: "invalid",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing kudos_id", () => {
    const result = heartToggleSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});

import { z } from "zod/v4";

// --- Rich text content type (Tiptap/ProseMirror JSON) ---

export type TiptapContent = {
  type: string;
  content?: TiptapContent[];
  text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  attrs?: Record<string, unknown>;
};

// --- Base entity types ---

export type Kudos = {
  id: string;
  sender_id: string;
  receiver_id: string;
  title: string;
  content: TiptapContent;
  is_anonymous: boolean;
  category: string | null;
  created_at: string;
  updated_at: string;
};

export type KudosHashtag = {
  id: string;
  kudos_id: string;
  hashtag: string;
};

export type KudosImage = {
  id: string;
  kudos_id: string;
  image_url: string;
  sort_order: number;
};

export type KudosHeart = {
  id: string;
  kudos_id: string;
  user_id: string;
  created_at: string;
};

// --- Profile types used in kudos context ---

export type KudosUserProfile = {
  id: string;
  full_name: string;
  avatar_url: string | null;
  badge: string | null;
  title: string | null;
  department: string | null;
  star_count: number;
};

// --- Composite types ---

export type KudosWithDetails = {
  id: string;
  sender: KudosUserProfile;
  receiver: KudosUserProfile;
  title: string;
  content: TiptapContent;
  is_anonymous: boolean;
  category: string | null;
  created_at: string;
  hashtags: string[];
  images: string[];
  heart_count: number;
  is_hearted: boolean;
};

export type UserKudosStats = {
  kudos_received: number;
  kudos_sent: number;
  hearts_received: number;
  secret_boxes_opened: number;
  secret_boxes_remaining: number;
};

export type SpotlightEntry = {
  user_id: string;
  full_name: string;
  kudos_count: number;
};

export type RecentGiftRecipient = {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  gift_description: string;
  opened_at: string;
};

// --- API request/response types ---

export type CreateKudosRequest = {
  receiver_id: string;
  title: string;
  content: TiptapContent;
  is_anonymous: boolean;
  hashtags: string[];
  image_urls: string[];
  category?: string;
};

export type CreateKudosResponse = {
  kudos: KudosWithDetails;
};

export type HeartToggleResponse = {
  heart_count: number;
  is_hearted: boolean;
};

// --- Zod validation schemas ---

const tiptapContentSchema: z.ZodType<TiptapContent> = z.object({
  type: z.string(),
  content: z.lazy(() => z.array(tiptapContentSchema)).optional(),
  text: z.string().optional(),
  marks: z
    .array(z.object({ type: z.string(), attrs: z.record(z.string(), z.unknown()).optional() }))
    .optional(),
  attrs: z.record(z.string(), z.unknown()).optional(),
});

export const createKudosSchema = z.object({
  receiver_id: z.uuid("Receiver ID must be a valid UUID"),
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title must be at most 100 characters"),
  content: tiptapContentSchema,
  is_anonymous: z.boolean().default(false),
  hashtags: z
    .array(z.string().min(1))
    .min(1, "At least one hashtag is required")
    .max(5, "Maximum 5 hashtags allowed"),
  image_urls: z
    .array(z.url("Each image must be a valid URL"))
    .max(5, "Maximum 5 images allowed")
    .default([]),
  category: z.string().optional(),
});

export type CreateKudosInput = z.infer<typeof createKudosSchema>;

export const heartToggleSchema = z.object({
  kudos_id: z.uuid("Kudos ID must be a valid UUID"),
});

export type HeartToggleInput = z.infer<typeof heartToggleSchema>;

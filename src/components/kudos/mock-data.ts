import type {
  KudosWithDetails,
  KudosUserProfile,
  UserKudosStats,
  RecentGiftRecipient,
  SpotlightEntry,
} from "@/types/kudos";

const mockSender: KudosUserProfile = {
  id: "user-1",
  full_name: "Huynh Duong Xuan",
  avatar_url: null,
  badge: "CECV2",
  title: "Rising Hero",
  department: "D1",
  star_count: 3,
};

const mockReceiver: KudosUserProfile = {
  id: "user-2",
  full_name: "Nguyen Ba Chuc",
  avatar_url: null,
  badge: "CECV3",
  title: "Legend Hero",
  department: "D2",
  star_count: 5,
};

export function createMockKudos(
  overrides: Partial<KudosWithDetails> = {}
): KudosWithDetails {
  return {
    id: "00000000-0000-4000-a000-000000000000",
    sender: mockSender,
    receiver: mockReceiver,
    title: "Nguoi truyen dong luc",
    content: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "Cam on nguoi em da luon giup do anh trong nhung luc kho khan nhat. Tinh than lam viec cua em rat tuyet voi va luon truyen cam hung cho moi nguoi xung quanh.",
            },
          ],
        },
      ],
    },
    is_anonymous: false,
    category: "IDOL GIOI TRE",
    created_at: "2025-10-30T10:00:00Z",
    hashtags: ["#Dedicated", "#Inspiring", "#Creative"],
    images: [],
    heart_count: 1000,
    is_hearted: false,
    ...overrides,
  };
}

const HIGHLIGHT_UUIDS = [
  "00000000-0000-4000-a000-000000000001",
  "00000000-0000-4000-a000-000000000002",
  "00000000-0000-4000-a000-000000000003",
  "00000000-0000-4000-a000-000000000004",
  "00000000-0000-4000-a000-000000000005",
];

export const MOCK_HIGHLIGHT_KUDOS: KudosWithDetails[] = Array.from(
  { length: 5 },
  (_, i) =>
    createMockKudos({
      id: HIGHLIGHT_UUIDS[i],
      heart_count: 1000 - i * 150,
      sender: {
        ...mockSender,
        id: `sender-${i + 1}`,
        full_name: [
          "Huynh Duong Xuan",
          "Tran Van Hoa",
          "Le Thi Mai",
          "Pham Duc Anh",
          "Vo Thanh Nhan",
        ][i],
      },
      receiver: {
        ...mockReceiver,
        id: `receiver-${i + 1}`,
        full_name: [
          "Nguyen Ba Chuc",
          "Hoang Van Tung",
          "Dang Thi Lan",
          "Bui Quang Huy",
          "Ngo Minh Tuan",
        ][i],
      },
    })
);

const FEED_UUIDS = Array.from(
  { length: 10 },
  (_, i) => `00000000-0000-4000-b000-${String(i + 1).padStart(12, "0")}`,
);

export const MOCK_FEED_KUDOS: KudosWithDetails[] = Array.from(
  { length: 10 },
  (_, i) =>
    createMockKudos({
      id: FEED_UUIDS[i],
      heart_count: 500 - i * 40,
      images: i % 3 === 0 ? ["/images/bg-keyvisual.webp"] : [],
      sender: {
        ...mockSender,
        id: `feed-sender-${i + 1}`,
        full_name: `Sunner Sender ${i + 1}`,
      },
      receiver: {
        ...mockReceiver,
        id: `feed-receiver-${i + 1}`,
        full_name: `Sunner Receiver ${i + 1}`,
      },
    })
);

export const MOCK_STATS: UserKudosStats = {
  kudos_received: 25,
  kudos_sent: 18,
  hearts_received: 142,
  secret_boxes_opened: 3,
  secret_boxes_remaining: 2,
};

export const MOCK_RECENT_GIFTS: RecentGiftRecipient[] = Array.from(
  { length: 7 },
  (_, i) => ({
    user_id: `gift-user-${i + 1}`,
    full_name: [
      "Nguyen Van A",
      "Tran Thi B",
      "Le Van C",
      "Pham Thi D",
      "Hoang Van E",
      "Vo Thi F",
      "Dang Van G",
    ][i],
    avatar_url: null,
    gift_description: "Secret Box #" + (i + 1),
    opened_at: new Date(Date.now() - i * 3600000).toISOString(),
  })
);

export const MOCK_SPOTLIGHT: SpotlightEntry[] = Array.from(
  { length: 30 },
  (_, i) => ({
    user_id: `spotlight-${i + 1}`,
    full_name: `Sunner ${i + 1}`,
    kudos_count: Math.floor(Math.random() * 50) + 1,
  })
);

export const MOCK_HASHTAGS = [
  "#Dedicated",
  "#Inspiring",
  "#Creative",
  "#Innovative",
  "#TeamPlayer",
];

export const MOCK_DEPARTMENTS = [
  "D1",
  "D2",
  "D3",
  "D4",
  "D5",
  "Ruby",
  "PHP",
  "Mobile",
];

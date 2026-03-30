import type { AwardCategory } from "@/types/homepage";

export const AWARD_CATEGORIES: AwardCategory[] = [
  {
    name: "Top Talent",
    slug: "top-talent",
    description:
      "Giải thưởng vinh danh những cá nhân xuất sắc nhất, có đóng góp nổi bật trong năm.",
    imageUrl: "/images/awards/top-talent.webp",
  },
  {
    name: "Top Project",
    slug: "top-project",
    description:
      "Giải thưởng dành cho dự án có thành tích xuất sắc, mang lại giá trị lớn cho khách hàng.",
    imageUrl: "/images/awards/top-project.webp",
  },
  {
    name: "Top Project Leader",
    slug: "top-project-leader",
    description:
      "Giải thưởng vinh danh những người lãnh đạo dự án xuất sắc nhất trong năm.",
    imageUrl: "/images/awards/top-project-leader.webp",
  },
  {
    name: "Best Manager",
    slug: "best-manager",
    description:
      "Giải thưởng dành cho các quản lý có năng lực lãnh đạo và phát triển đội ngũ tốt nhất.",
    imageUrl: "/images/awards/best-manager.webp",
  },
  {
    name: "Signature 2025 - Creator",
    slug: "signature-2025-creator",
    description:
      "Giải thưởng đặc biệt năm 2025, vinh danh những người sáng tạo đột phá.",
    imageUrl: "/images/awards/signature-2025-creator.webp",
  },
  {
    name: "MVP",
    slug: "mvp",
    description:
      "Most Valuable Player - Giải thưởng dành cho cá nhân có giá trị nhất trong năm.",
    imageUrl: "/images/awards/mvp.webp",
  },
];

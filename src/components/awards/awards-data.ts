import type { AwardCategoryDetail } from "@/types/awards";

export const AWARDS_DATA: AwardCategoryDetail[] = [
  {
    id: "top-talent",
    name: "Top Talent",
    slug: "top-talent",
    description:
      "Giải thưởng vinh danh những cá nhân xuất sắc nhất, có đóng góp nổi bật trong năm.",
    imageUrl: "/images/awards/top-talent.webp",
    fullDescription:
      "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc nhất năm 2025 — những người không ngừng nỗ lực, đóng góp to lớn cho sự phát triển chung. Họ là những cá nhân dũng cảm vượt khó, luôn mang lại giá trị và sự kỳ vọng, được đánh giá cao bởi khách hàng và đồng đội. Với tinh thần lãnh đạo truyền cảm hứng và khả năng giải quyết vấn đề, họ luôn là người dẫn đường, dẫn dắt sáng tạo và lan tỏa ảnh hưởng tích cực đến cả tập thể.",
    quantity: 10,
    quantityUnit: "Đơn vị",
    prizes: [{ amount: "7.000.000 VNĐ", label: "cho mỗi giải thưởng" }],
  },
  {
    id: "top-project",
    name: "Top Project",
    slug: "top-project",
    description:
      "Giải thưởng dành cho dự án có thành tích xuất sắc, mang lại giá trị lớn cho khách hàng.",
    imageUrl: "/images/awards/top-project.webp",
    fullDescription:
      "Giải thưởng Top Project vinh danh các dự án có kết quả xuất sắc vượt kỳ vọng. Hiệu quả sản lượng tối ưu và sự tận tâm trong làm việc tận hiến. Đây là các dự án có sở hữu phẩm chất kỹ thuật cao, hiệu quả tài chính nổi bật và sự đổi mới để cải tiến sáng tạo trong quá trình vận hành kể cả với khách hàng cả nội bộ. Giải thưởng giúp lan tỏa niềm tin: chất lượng và sự đồng hành cùng phát triển với khách hàng. Giải thưởng này cũng là niềm khích lệ tự hào, chuẩn phát triển mới tốt hơn trong phát triển dự án, tạo nên một hình ảnh về sự xuất sắc và chuyên nghiệp.",
    quantity: 2,
    quantityUnit: "Tập thể",
    prizes: [{ amount: "15.000.000 VNĐ", label: "cho mỗi giải thưởng" }],
  },
  {
    id: "top-project-leader",
    name: "Top Project Leader",
    slug: "top-project-leader",
    description:
      "Giải thưởng vinh danh những người lãnh đạo dự án xuất sắc nhất trong năm.",
    imageUrl: "/images/awards/top-project-leader.webp",
    fullDescription:
      'Giải thưởng Top Project Leader vinh danh những nhà quản lý dự án xuất sắc — những người luôn hết lòng tận tụy, mà từ đó "Aim High — Be Agile!" trong mọi hoạt động. Họ có khả năng dẫn dắt đội ngũ, truyền cảm hứng cho các thành viên không chỉ cùng nhau vượt qua thử thách và đạt được mục tiêu dự án, mà còn phát triển theo con đường sáng tạo và tư duy cải tiến linh hoạt. Với tầm nhìn chiến lược, tinh thần Master, và sự trưởng thành đã tạo thành phẩm bản lĩnh lòng — hạnh phúc bên của chính mình.',
    quantity: 3,
    quantityUnit: "Cá nhân",
    prizes: [{ amount: "7.000.000 VNĐ", label: "cho mỗi giải thưởng" }],
  },
  {
    id: "best-manager",
    name: "Best Manager",
    slug: "best-manager",
    description:
      "Giải thưởng dành cho các quản lý có năng lực lãnh đạo và phát triển đội ngũ tốt nhất.",
    imageUrl: "/images/awards/best-manager.webp",
    fullDescription:
      "Giải thưởng Best Manager vinh danh những người lãnh đạo đội nhóm hiệu quả — người đã dẫn dắt đội ngũ của mình tạo ra kết quả vượt kỳ vọng, tạo dựng văn hóa làm việc tích cực và phát triển năng lực nhân viên một cách bền vững. Được sự tín nhiệm của tất cả. Đội ngũ hoạt động chính xác và liên mới tạo thêm sáng tạo, tạo dựng vào kết quả tốt khi giải quyết nhanh mọi tình huống, dễ dàng kiến tạo, biến sáng tạo đến chiến, nhận lấy chỉ dẫn đến tác ra những thay đổi và tinh thần cách mạng.",
    quantity: 1,
    quantityUnit: "Cá nhân",
    prizes: [{ amount: "10.000.000 VNĐ", label: "" }],
  },
  {
    id: "signature-2025-creator",
    name: "Signature 2025 - Creator",
    slug: "signature-2025-creator",
    description:
      "Giải thưởng đặc biệt năm 2025, vinh danh những người sáng tạo đột phá.",
    imageUrl: "/images/awards/signature-2025-creator.webp",
    fullDescription:
      'Giải thưởng Signature vinh danh cá nhân và nhân hội tập thể đã tạo nên bước tiến đột phá trong sáng tạo, mang dấu Sun* trưởng đặc biệt trong từng thế kỷ.\n\nTrong năm 2025, giải thưởng Signature vinh danh Creator — cá nhân/tập thể mang ý tưởng sáng tạo và đóng góp vào tạo ra sản phẩm/giải pháp/chương trình mang giá trị tích cực, tiên phong trong hành động. Họ là những người nhập khẩu sáng tạo đổi mới, dám nghĩ dám làm, là linh hồn của những giải pháp đều tiến, mang lại giá trị to lớn cho dự án, khách hàng hoặc cả chúng. Với bạn, hãy kiên xác và tính thần "Creator" đến trong của Sun*. Họ là hướng chỉ đấu tiến của từ mỗi sự thức đổi mà vẫn còn những thành tựu mới cho cách mà người Sun* tạo giá trị.',
    quantity: 1,
    quantityUnit: "Cá nhân\nTập thể",
    prizes: [
      { amount: "5.000.000 VNĐ", label: "cho giải cá nhân" },
      { amount: "8.000.000 VNĐ", label: "cho giải tập thể" },
    ],
  },
  {
    id: "mvp",
    name: "MVP (Most Valuable Person)",
    slug: "mvp",
    description:
      "Most Valuable Player - Giải thưởng dành cho cá nhân có giá trị nhất trong năm.",
    imageUrl: "/images/awards/mvp.webp",
    fullDescription:
      "Giải thưởng MVP vinh danh cá nhân xuất sắc nhất — người có giá trị toàn diện cho tổ chức, vượt trên mọi mong đợi và đóng góp đặc biệt trong năm.\n\nKhông chỉ nổi bật với hiệu suất và kết quả công việc, họ còn là nguồn cảm hứng trong nhiều hoạt động, từ chuyên môn cho tới giá trị cộng đồng. Trong đó, tư duy đổi mới, tinh thần cống hiến, sự lan tỏa giá trị đặc biệt là cầu nối mạnh mẽ trong hành trình của Sun* phát triển.\n\nMVP là người đã hội tụ đầy đủ phẩm chất của người Sun* và nó, dũng cảm thúc đẩy tương mình trong hành trình bền vững từ chính bên trong bạn với những việc thành tựu Sun*, góp phần đặt dấu ấn cho tạo tương lai tốt viên và không đều như được cống hiến.",
    quantity: 1,
    quantityUnit: "Cá nhân",
    prizes: [{ amount: "15.000.000 VNĐ", label: "" }],
  },
];

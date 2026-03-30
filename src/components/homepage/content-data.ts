import type { Locale } from "@/i18n/translations";

type ContentData = {
  paragraphs: string[];
  quote: string;
  quoteAttribution: string;
};

const vi: ContentData = {
  paragraphs: [
    "Root Further - Bén Rễ Vươn Xa, chủ đề của Sun* Annual Awards 2025, là lời khẳng định cho hành trình phát triển bền vững, nơi mỗi cá nhân và tập thể không ngừng bén rễ sâu vào giá trị cốt lõi, để từ đó vươn xa hơn trong hành trình kiến tạo giá trị.",
    "Tại Sun*, chúng tôi tin rằng sự phát triển bền vững bắt nguồn từ nền tảng vững chắc. Giống như một cái cây muốn vươn cao, trước hết phải bén rễ sâu — rễ của văn hóa, rễ của chuyên môn, rễ của sự gắn kết và tinh thần đồng đội.",
    "Sun* Annual Awards 2025 không chỉ là dịp để vinh danh, mà còn là cơ hội để chúng ta cùng nhìn lại hành trình, trân trọng những đóng góp thầm lặng, và tiếp tục nuôi dưỡng những giá trị đã tạo nên Sun*.",
  ],
  quote: "A tree with deep roots fears no storm",
  quoteAttribution: "Cây sâu bén rễ, bão giông chẳng nề - Ngạn ngữ",
};

const en: ContentData = {
  paragraphs: [
    "Root Further — the theme of Sun* Annual Awards 2025 — is a declaration of sustainable growth, where every individual and team continuously roots deeper into core values, reaching further on the journey of creating value.",
    "At Sun*, we believe sustainable growth springs from a solid foundation. Like a tree that aspires to reach high, it must first root deep — roots of culture, roots of expertise, roots of connection and team spirit.",
    "Sun* Annual Awards 2025 is not only a celebration, but also an opportunity for us to look back on our journey, appreciate the quiet contributions, and continue nurturing the values that make Sun*.",
  ],
  quote: "A tree with deep roots fears no storm",
  quoteAttribution: "Vietnamese proverb",
};

const contentData: Record<Locale, ContentData> = { vi, en };

export function getContentData(locale: Locale): ContentData {
  return contentData[locale];
}

import type { TiptapContent } from "@/types/kudos";

export function extractPlainText(content: TiptapContent): string {
  if (content.text) return content.text;
  if (!content.content) return "";
  return content.content.map(extractPlainText).join("");
}

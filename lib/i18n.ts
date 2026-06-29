import type { Locale, LocalizedText } from "@/data/content";

export function pick(text: LocalizedText, locale: Locale): string {
  if (locale === "en") {
    return text.en && text.en.length > 0 ? text.en : text.zh;
  }
  return text.zh;
}

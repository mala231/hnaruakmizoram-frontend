import en from "@/messages/en.json";
import mz from "@/messages/mz.json";

type MessageKey = string;

const messages: Record<string, Record<string, any>> = { en, mz };

/**
 * Returns a translated string for the given key and language.
 * Falls back to English if the Mizo translation is missing.
 * Supports dot-notation keys like "nav.home".
 */
export function t(key: MessageKey, lang: string): string {
  const locale = lang === "mz" ? "mz" : "en";
  const source = messages[locale] || messages["en"];

  const keys = key.split(".");
  let result: any = source;
  for (const k of keys) {
    result = result?.[k];
    if (result === undefined) break;
  }

  // Fallback to English if missing in current locale
  if (result === undefined || result === null) {
    let fallback: any = messages["en"];
    for (const k of keys) {
      fallback = fallback?.[k];
      if (fallback === undefined) break;
    }
    return typeof fallback === "string" ? fallback : key;
  }

  return typeof result === "string" ? result : key;
}

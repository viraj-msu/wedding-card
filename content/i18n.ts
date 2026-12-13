/* ================================================================
   LANGUAGES – English is served at "/", Gujarati at "/gu".
   ================================================================ */

export const LANGS = ["en", "gu"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** URL for each language. */
export const LANG_PATH: Record<Lang, string> = { en: "/", gu: "/gu" };

/** Value for <html lang="…">. */
export const HTML_LANG: Record<Lang, string> = { en: "en-IN", gu: "gu" };

const GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";

/** Gujarati numerals in Gujarati, unchanged in English. */
export function localDigits(value: string | number, lang: Lang): string {
  const text = String(value);
  return lang === "gu" ? text.replace(/\d/g, (d) => GU_DIGITS[Number(d)]) : text;
}

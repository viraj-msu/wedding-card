"use client";

/* Holds the current language and gives every component its text.
   Switching language is instant (no page load, so music keeps playing);
   it also updates the address bar ("/" or "/gu"), <html lang>, the tab
   title, and remembers the choice on the guest's phone. */

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { HTML_LANG, LANG_PATH, localDigits, type Lang } from "@/content/i18n";
import { STRINGS, type Strings } from "@/content/strings";

const STORAGE_KEY = "invite-language";

type LanguageContextValue = {
  lang: Lang;
  t: Strings;
  setLang: (lang: Lang) => void;
  /** Gujarati numerals when Gujarati is selected. */
  digits: (value: string | number) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be blocked in some in-app browsers */
    }
  }, []);

  // A guest who chose Gujarati before and opens the English link again
  // gets Gujarati. Links to /gu always open in Gujarati.
  useEffect(() => {
    if (initialLang !== "en") return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === "gu") setLangState("gu");
    } catch {
      /* ignore */
    }
  }, [initialLang]);

  // Keep the page's language, title and address in step.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = STRINGS[lang].meta.title;
    const path = LANG_PATH[lang];
    if (window.location.pathname !== path) {
      window.history.replaceState(window.history.state, "", path + window.location.hash);
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: STRINGS[lang], setLang, digits: (v) => localDigits(v, lang) }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

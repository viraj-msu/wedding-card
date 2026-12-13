"use client";

/* Floating round buttons: language (top-right) and music (bottom-right). */

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageProvider";
import { MUSIC_SRC } from "@/content/config";
import type { Lang } from "@/content/i18n";

/** Short label shown on the button, and the full name (in its own
 *  language) for the tooltip and screen readers. */
const LANG_LABEL: Record<Lang, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  gu: { short: "GU", full: "ગુજરાતી" },
};

/** One tap switches language. The button shows the language it switches
 *  TO: "GU" on the English page, "EN" on the Gujarati page. */
export function LanguageButton() {
  const { lang, setLang, t } = useLang();
  const next: Lang = lang === "en" ? "gu" : "en";
  return (
    <button type="button" className="fab lang-btn" title={LANG_LABEL[next].full} onClick={() => setLang(next)}>
      <span aria-hidden="true">{LANG_LABEL[next].short}</span>
      <span className="visually-hidden">
        {t.nav.changeLanguage} <span lang={next}>{LANG_LABEL[next].full}</span>
      </span>
    </button>
  );
}

/** Music plays only after a tap (phones block autoplay), and the file is not
 *  downloaded until then. It pauses while the page is in the background and
 *  carries on when the guest comes back. Hidden if the file can't load. */
export function MusicButton() {
  const { t } = useLang();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hinting, setHinting] = useState(true);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let resumeOnReturn = false;
    const onVisibility = () => {
      if (document.hidden) {
        resumeOnReturn = !audio.paused;
        audio.pause();
      } else if (resumeOnReturn) {
        audio.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHinting(false);
    if (audio.paused) {
      audio.volume = 0.6;
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <button
        type="button"
        className={`fab music-btn${hinting ? " is-hinting" : ""}`}
        aria-pressed={playing}
        aria-label={t.music.label}
        title={t.music.label}
        hidden={broken}
        onClick={toggle}
      >
        {/* Note icon: Material Icons "music_note" (Apache 2.0) */}
        <svg className="icon-paused" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
        <svg className="icon-playing" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <rect className="bar" x="4" y="6" width="3.6" height="14" rx="1.8" />
          <rect className="bar" x="10.2" y="3" width="3.6" height="17" rx="1.8" />
          <rect className="bar" x="16.4" y="8" width="3.6" height="12" rx="1.8" />
        </svg>
      </button>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setBroken(true)}
      />
    </>
  );
}

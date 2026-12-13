"use client";

/* 2. COUNTDOWN – days, hours, minutes and seconds to WEDDING_DATE.
   The server renders dashes; the numbers start once the page is live,
   so server and browser never disagree about the time. */

import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";
import { WEDDING_DATE } from "@/content/config";

type Remaining = { days: number; hours: number; minutes: number; seconds: number } | "done" | null;

function remaining(target: number): Remaining {
  const diff = target - Date.now();
  if (diff <= 0) return "done";
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown() {
  const { t, digits } = useLang();
  const [left, setLeft] = useState<Remaining>(null);

  useEffect(() => {
    const target = new Date(WEDDING_DATE).getTime();
    const tick = () => {
      const next = remaining(target);
      setLeft(next);
      if (next === "done") clearInterval(id);
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, []);

  const show = (n: number | undefined, pad = true) =>
    n === undefined ? "–" : digits(pad ? String(n).padStart(2, "0") : n);
  const value = left && left !== "done" ? left : undefined;

  const units = [
    { label: t.countdown.days, text: show(value?.days, false) },
    { label: t.countdown.hours, text: show(value?.hours) },
    { label: t.countdown.minutes, text: show(value?.minutes) },
    { label: t.countdown.seconds, text: show(value?.seconds) },
  ];

  return (
    <section className="section" id="countdown" aria-labelledby="countdown-title">
      <div className="container reveal">
        <div className="section-head">
          <p className="eyebrow">{t.countdown.eyebrow}</p>
          <h2 className="section-title" id="countdown-title">{t.countdown.title}</h2>
          <p className="countdown-when">
            {t.countdown.whenBefore}
            <time dateTime="2027-01-29">{t.countdown.whenDate}</time>
            {t.countdown.whenAfter}
          </p>
        </div>

        {left === "done" ? (
          <p className="countdown-done">{t.countdown.done}</p>
        ) : (
          /* role="timer" is not announced every second, so screen readers aren't flooded */
          <div className="countdown-grid" role="timer" aria-label={t.countdown.timerLabel}>
            {units.map((u) => (
              <div className="unit" key={u.label}>
                <span className="unit-num">{u.text}</span>
                <span className="unit-label">{u.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

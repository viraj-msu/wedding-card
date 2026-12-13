"use client";

/* 6. RSVP – builds a WhatsApp message in the guest's language and opens
   WhatsApp. Nothing is stored. Set WHATSAPP_NUMBER in content/config.ts. */

import { useState, type FormEvent, type InvalidEvent } from "react";
import { useLang } from "./LanguageProvider";
import { WHATSAPP_NUMBER } from "@/content/config";

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6];

export default function Rsvp() {
  const { t, digits } = useLang();
  const [declined, setDeclined] = useState(false);
  const [sent, setSent] = useState(false); // shows the "Opening WhatsApp…" line

  // Friendlier wording for the browser's "please fill this in" bubbles
  // (only where a translation is given in strings.ts).
  const onInvalid = (e: InvalidEvent<HTMLInputElement>) => {
    const field = e.currentTarget;
    const message = field.type === "radio" ? t.rsvp.needChoice : t.rsvp.needName;
    if (message) field.setCustomValidity(message);
  };
  const clearValidity = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    form.querySelectorAll<HTMLInputElement>("input, textarea").forEach((f) => f.setCustomValidity(""));
  };

  // The browser checks required fields before this runs.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const attending = data.get("attending") === "yes";
    const message = String(data.get("message") ?? "").trim();

    const lines = [
      t.whatsapp.title,
      "",
      t.whatsapp.name + name,
      t.whatsapp.attending + (attending ? t.whatsapp.yes : t.whatsapp.no),
    ];
    if (attending) lines.push(t.whatsapp.guests + digits(String(data.get("guests") ?? "1")));
    if (message) lines.push(t.whatsapp.message + message);

    const number = WHATSAPP_NUMBER.replace(/\D/g, "");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);

    // New tab where possible; otherwise (e.g. in-app browsers) go straight there.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  };

  return (
    <section className="section" id="rsvp" aria-labelledby="rsvp-title">
      <div className="container">
        <div className="rsvp-card reveal">
          {/* the cover's gold corner flourishes */}
          {(["tl", "tr", "bl", "br"] as const).map((c) => (
            <img key={c} className={`rsvp-corner rsvp-corner--${c}`} src="/hero/corner.svg" alt="" decoding="async" draggable={false} />
          ))}

          <div className="section-head">
            <p className="eyebrow">{t.rsvp.eyebrow}</p>
            <h2 className="section-title" id="rsvp-title">{t.rsvp.title}</h2>
            <p className="lead">{t.rsvp.lead}</p>
          </div>

          <form
            aria-describedby="rsvp-note"
            onSubmit={onSubmit}
            onInput={clearValidity}
            onChange={clearValidity}
          >
            <div className="field">
              <label htmlFor="guest-name">{t.rsvp.name}</label>
              <input
                id="guest-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                pattern=".*\S.*"
                title={t.rsvp.needName || undefined}
                placeholder={t.rsvp.namePlaceholder}
                onInvalid={onInvalid}
              />
            </div>

            <fieldset className="field">
              <legend>{t.rsvp.joining}</legend>
              <div className="choices">
                <label className="choice">
                  <input type="radio" name="attending" value="yes" required onInvalid={onInvalid} onChange={() => setDeclined(false)} />
                  <span>{t.rsvp.yes}</span>
                </label>
                <label className="choice">
                  <input type="radio" name="attending" value="no" onChange={() => setDeclined(true)} />
                  <span>{t.rsvp.no}</span>
                </label>
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="guest-count">
                <span>{t.rsvp.guests}</span> <span className="hint">{t.rsvp.guestsHint}</span>
              </label>
              {/* Guest count doesn't apply when someone declines */}
              <select id="guest-count" name="guests" disabled={declined} defaultValue="1">
                {GUEST_OPTIONS.map((n) => (
                  <option key={n} value={n}>{digits(n)}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="guest-message">
                <span>{t.rsvp.message}</span> <span className="hint">{t.rsvp.messageHint}</span>
              </label>
              <textarea id="guest-message" name="message" rows={4} maxLength={500} placeholder={t.rsvp.messagePlaceholder} />
            </div>

            <div className="rsvp-actions">
              <button type="submit" className="btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
                </svg>
                <span>{t.rsvp.submit}</span>
              </button>
              <p className="form-note" id="rsvp-note">{t.rsvp.note}</p>
              <p className="form-status" role="status">{sent ? t.rsvp.status : ""}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

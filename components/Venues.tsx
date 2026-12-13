"use client";

/* 4. VENUES – both venues with an "Open in Maps" button, plus the map drawing. */

import { useLang } from "./LanguageProvider";
import VenueMap from "./VenueMap";
import { MAPS } from "@/content/config";
import { fill } from "@/content/strings";

export default function Venues() {
  const { t } = useLang();
  const venues = [
    { key: "kabir" as const, ...t.venues.kabir },
    { key: "jalaram" as const, ...t.venues.jalaram },
  ];

  return (
    <section className="section section--wine" id="venue" aria-labelledby="venue-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.venues.eyebrow}</p>
          <h2 className="section-title" id="venue-title">{t.venues.title}</h2>
        </div>

        <div className="venue-grid">
          <div className="venue-list reveal">
            {venues.map((v) => (
              <div className="venue" key={v.key}>
                <p className="eyebrow">{v.events}</p>
                <p className="venue-name">{v.name}</p>
                <address>{v.address}</address>
                <a className="btn" href={MAPS[v.key]} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  <span>{t.venues.open}</span>
                  <span className="visually-hidden">{fill(t.venues.openTo, { place: v.name })}</span>
                </a>
              </div>
            ))}
          </div>

          <VenueMap />
        </div>
      </div>
    </section>
  );
}

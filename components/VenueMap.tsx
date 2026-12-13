"use client";

/* Illustrated map of Bilimora with the two venues – a lightweight drawing
   instead of a heavy embedded map. Pin positions are illustrative only. */

import { useLang } from "./LanguageProvider";

export default function VenueMap() {
  const { t } = useLang();
  return (
    <div className="map reveal" role="img" aria-label={t.venues.mapLabel}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        {/* river */}
        <path d="M-10 270c60-20 110 0 170-10s120-40 250-20v70H-10z" fill="#e9e0cf"/>
        {/* faint grid of minor streets */}
        <g stroke="#e8d6b4" strokeWidth="2">
          <path d="M0 60h400M0 140h400M0 200h400M60 0v300M150 0v300M300 0v300"/>
        </g>
        {/* main roads */}
        <g fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round">
          <path d="M-10 230C80 200 140 170 200 140S330 60 410 40"/>
          <path d="M120 -10C130 80 140 160 110 310"/>
        </g>
        <g fill="none" stroke="#b8860b" strokeWidth="1" strokeDasharray="6 6" opacity=".7">
          <path d="M-10 230C80 200 140 170 200 140S330 60 410 40"/>
        </g>
        <text x="390" y="286" textAnchor="end" fontFamily="Georgia, serif" fontSize="13" fontStyle="italic" fill="#6b3a41">{t.venues.mapTown}</text>
        {/* pin 1: Kabir Nagar */}
        <g transform="translate(270 92)">
          <ellipse cy="4" rx="10" ry="3.5" fill="#4a1d24" opacity=".15"/>
          <path d="M0 2C-3-8-15-15-15-27a15 15 0 0 1 30 0C15-15 3-8 0 2z" fill="#5a1a25" stroke="#c9a04f" strokeWidth="1.5"/>
          <circle cy="-27" r="6" fill="#e9cc85"/>
        </g>
        <g transform="translate(222 110)">
          <rect width="96" height="26" rx="13" fill="#fffbf5" stroke="#b8860b"/>
          <text x="48" y="17.5" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#4a1d24">{t.venues.kabir.name}</text>
        </g>
        {/* pin 2: Jalaram Hall */}
        <g transform="translate(118 196)">
          <ellipse cy="4" rx="10" ry="3.5" fill="#4a1d24" opacity=".15"/>
          <path d="M0 2C-3-8-15-15-15-27a15 15 0 0 1 30 0C15-15 3-8 0 2z" fill="#5a1a25" stroke="#c9a04f" strokeWidth="1.5"/>
          <circle cy="-27" r="6" fill="#e9cc85"/>
        </g>
        <g transform="translate(66 214)">
          <rect width="104" height="26" rx="13" fill="#fffbf5" stroke="#b8860b"/>
          <text x="52" y="17.5" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#4a1d24">{t.venues.jalaram.name}</text>
        </g>
      </svg>
    </div>
  );
}

"use client";

/* 1. COVER – "royal maroon & gold foil".

   A deep burgundy wall with a tone-on-tone damask, a gold-framed arch with a
   kalash finial, a Ganesh crest, gold-foil names, and brass lanterns
   hanging in front. Layers, back to front:
     wall      damask pattern and vignette (the cover's own background)
     arch      burgundy panel, beaded double gold line, finial
     content   Ganesh crest, names, invitation line, date
     lanterns  brass lanterns on chains and drifting gold dust
     frame     fine gold border with corner flourishes, scalloped bottom edge
   As the page scrolls, the arch drifts back and the lanterns come forward:
   a pure-CSS scroll-driven animation, no JavaScript (see "Cover depth" in
   globals.css). The artwork is static SVG, painted once. */

import { Divider } from "./Ornaments";
import { useLang } from "./LanguageProvider";
import { ArchPanel } from "./HeroArt";

/** A decorative picture from public/hero/ (tiny static SVGs, so a plain <img>) */
function Art({ src, className }: { src: string; className: string }) {
  return <img src={`/hero/${src}.svg`} className={className} alt="" decoding="async" draggable={false} />;
}

/** Lanterns: two on phones, six on wide screens (see .lx-lantern--* in CSS) */
const LANTERNS = ["l1", "r1", "l2", "r2", "l3", "r3"];
const DUST = 12;

export default function Cover() {
  const { t } = useLang();

  return (
    <header className="cover" id="top">
      {/* ---- arch (decorative) ---- */}
      <div className="lx-layer lx-arch" aria-hidden="true">
        <div className="lx-in">
          <ArchPanel />
          <Art src="finial" className="lx-finial" />
        </div>
      </div>

      {/* ---- words ---- */}
      <div className="lx-layer lx-content">
        <div className="cover-content">
          {/* Ganesh in a gold crest: an auspicious start, as on printed cards */}
          <div className="lx-crest" aria-hidden="true">
            <Art src="crest" className="lx-crest-art" />
            <span className="lx-ganesha" />
          </div>
          <p className="lx-invocation">{t.cover.invocation}</p>
          <div className="lx-text">
            <p className="eyebrow">{t.cover.eyebrow}</p>
            <h1 className="names">
              <span>{t.cover.groom}</span>{" "}
              <span className="amp">&amp;</span>{" "}
              <span>{t.cover.bride}</span>
            </h1>
            <p className="invite-line">{t.cover.invite}</p>
            <Divider />
            <p className="cover-date">
              <time dateTime="2027-01-29">{t.cover.date}</time>
            </p>
          </div>
        </div>
      </div>

      {/* ---- lanterns and gold dust in front (decorative) ---- */}
      <div className="lx-layer lx-front" aria-hidden="true">
        {LANTERNS.map((id) => (
          <div key={id} className={`lx-lantern lx-lantern--${id}`}>
            <Art src="lantern" className="lx-lantern-art" />
          </div>
        ))}
        {/* two groups that twinkle in turn (two animations, not twelve) */}
        {["a", "b"].map((group) => (
          <div key={group} className={`lx-dust-group lx-dust-group--${group}`}>
            {Array.from({ length: DUST / 2 }, (_, i) => (
              <span key={i} className="lx-dust" />
            ))}
          </div>
        ))}
      </div>

      {/* ---- frame (decorative) ---- */}
      <div className="lx-frame" aria-hidden="true">
        <Art src="corner" className="lx-corner lx-corner--tl" />
        <Art src="corner" className="lx-corner lx-corner--tr" />
        <Art src="corner" className="lx-corner lx-corner--bl" />
        <Art src="corner" className="lx-corner lx-corner--br" />
      </div>
      <div className="lx-edge" aria-hidden="true" />

      <a className="scroll-hint" href="#countdown">
        <span>{t.cover.scroll}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </header>
  );
}

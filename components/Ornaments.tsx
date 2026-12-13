/* Ornaments drawn once as SVG <symbol>s and reused with <use>.
   Their colour follows the CSS `color` of wherever they are placed. */

/** Put once on the page: defines #motif. */
export function OrnamentSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {/* Small diamond motif for dividers */}
        <symbol id="motif" viewBox="0 0 48 16">
          <path d="M24 1l7 7-7 7-7-7z" fill="none" stroke="currentColor"/>
          <path d="M24 5l3 3-3 3-3-3z" fill="#be123c"/>
          <circle cx="11" cy="8" r="1.6" fill="currentColor"/>
          <circle cx="37" cy="8" r="1.6" fill="currentColor"/>
        </symbol>

      </defs>
    </svg>
  );
}

/** Thin gold line – diamond – line. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <svg>
        <use href="#motif" />
      </svg>
    </div>
  );
}

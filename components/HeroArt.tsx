/* The gold-foil arch for the cover, and the same arch as a photo frame for
   the gallery. The other ornaments (lanterns, corners, pattern, finial,
   scalloped edges, lotus) are static SVG in public/hero/, drawn by
   scripts/hero-art.mjs, so the browser paints them once. */

/** The arch opening, in a 400 × 2000 box. The legs run to the bottom so the
 *  same shape works for any screen height. The drawing may be stretched
 *  sideways (preserveAspectRatio="none") to widen the arch on desktop; its
 *  strokes are non-scaling, so the lines keep an even thickness. */
/** The arch outline, 400 wide, with its legs ending at `bottom`. */
const archPath = (bottom: number) =>
  "M200 22C212 58 244 87 272 100C290 108 300 123 300 144C326 141 350 160 356 193C370 198 384 216 384 248" +
  `L384 ${bottom}L16 ${bottom}L16 248C16 216 30 198 44 193C50 160 74 141 100 144C100 123 110 108 128 100C156 87 188 58 200 22Z`;

export const ARCH_PATH = archPath(2000);

/** The gallery's portrait arch, in a 400 × 600 box (2 : 3). */
const PHOTO_ARCH = archPath(588);

/** Put once on the page: the arch as a clip shape for photos, scaled to
 *  whatever box it clips (objectBoundingBox). */
export function PhotoArchClip() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <clipPath id="photo-arch" clipPathUnits="objectBoundingBox">
        <path transform="scale(0.0025 0.0016667)" d={PHOTO_ARCH} />
      </clipPath>
    </svg>
  );
}

/** Beaded double gold line around a photo, like the cover's arch. */
export function PhotoArchFrame() {
  return (
    <svg className="photo-frame" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={PHOTO_ARCH} fill="none" stroke="#c9a04f" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      <path d={PHOTO_ARCH} fill="none" stroke="#5a1a25" strokeWidth="5.5" vectorEffect="non-scaling-stroke" />
      <path d={PHOTO_ARCH} fill="none" stroke="#e9cc85" strokeWidth="2" strokeLinecap="round" strokeDasharray="0 6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Burgundy panel inside a beaded double gold line, lifted off the wall by a
 *  soft shadow (stacked faint strokes rather than a costly blur filter). */
export function ArchPanel() {
  return (
    <svg className="lx-arch-art" viewBox="0 0 400 2000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="lx-panel" cx="50%" cy="16%" r="70%" gradientTransform="translate(0.5 0.16) scale(1 0.32) translate(-0.5 -0.16)">
          <stop offset="0" stopColor="#7d2a37" />
          <stop offset="0.55" stopColor="#5a1a25" />
          <stop offset="1" stopColor="#45121b" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#12030a" strokeOpacity="0.09" transform="translate(0 6)">
        {[46, 36, 27, 19, 12].map((w) => (
          <path key={w} d={ARCH_PATH} strokeWidth={w} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <path d={ARCH_PATH} fill="url(#lx-panel)" />
      {/* double line: a wide gold stroke with a panel-coloured stroke on top */}
      <path d={ARCH_PATH} fill="none" stroke="#d4ae5f" strokeWidth="11" vectorEffect="non-scaling-stroke" />
      <path d={ARCH_PATH} fill="none" stroke="#4d1520" strokeWidth="7" vectorEffect="non-scaling-stroke" />
      {/* beads between the lines */}
      <path d={ARCH_PATH} fill="none" stroke="#e9cc85" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 7" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

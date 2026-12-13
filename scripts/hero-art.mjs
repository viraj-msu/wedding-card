// Writes the cover's gold-foil artwork as static SVG files in public/hero/.
//
// The pictures are standalone images (not inline SVG in the page) so the
// browser paints each one once and then only moves it: the layered cover
// stays smooth on phones.
//
//   node scripts/hero-art.mjs
//
// Edit the drawings here and run the script again; commit the SVG files.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "hero");
const f = (n) => +n.toFixed(2);
const svg = (viewBox, defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><defs>${defs}</defs>${body}</svg>\n`;

/* Gold foil: a diagonal gradient with bright highlights, like pressed foil.
   userSpaceOnUse keeps the sheen consistent across a whole drawing. */
const foil = (id, x1, y1, x2, y2) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  `<stop offset="0" stop-color="#a67a26"/><stop offset=".22" stop-color="#f3dc98"/><stop offset=".4" stop-color="#c39434"/>` +
  `<stop offset=".58" stop-color="#fbedc0"/><stop offset=".78" stop-color="#b58629"/><stop offset="1" stop-color="#e8c873"/></linearGradient>`;

/** n copies of `shape`, rotated evenly around 0,0 */
const ring = (n, shape, offset = 0) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${f((360 / n) * (i + offset))})">${shape}</g>`).join("");

const files = {};

/* ---- Background: tone-on-tone ogee lattice (damask), a repeating tile.
   pattern.svg for the burgundy, paper.svg (darker gold, fainter) for the
   ivory sections. ---- */
const damask = (gold, lineOpacity, dotOpacity) => svg("0 0 72 108", "",
  `<g fill="none" stroke="${gold}" stroke-opacity="${lineOpacity}" stroke-width=".9">` +
  `<path d="M0 0C0 30 36 24 36 54S72 78 72 108M72 0C72 30 36 24 36 54S0 78 0 108"/>` +
  // a small lotus bud in the middle of each ogee cell
  [[0, 54], [72, 54], [36, 0], [36, 108]].map(([x, y]) =>
    `<path transform="translate(${x} ${y})" d="M0-11C5-5 5 2 0 7C-5 2-5-5 0-11ZM-6 1C-6 6-3 9 0 9S6 6 6 1"/>`).join("") +
  `</g><g fill="${gold}" fill-opacity="${dotOpacity}">` +
  [[36, 54], [0, 0], [72, 0], [0, 108], [72, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join("") +
  `</g>`);
files["pattern.svg"] = damask("#e2bd72", ".13", ".18");
files["paper.svg"] = damask("#b8860b", ".09", ".15");

/* ---- Corner flourish for the frame (top-left; mirrored in CSS) ---- */
{
  const petal = `<path d="M0 0C6-10 6-24 0-34C-6-24-6-10 0 0Z"/>`;
  const fan = [90, 112.5, 135, 157.5, 180].map((a) => `<g transform="translate(14 14) rotate(${a})">${petal}</g>`).join("");
  const scroll = `<path d="M44 15C58 28 76 4 94 14C103 19 101 30 92 29C86 28 86 21 91 20"/>` +
    `<path d="M62 18C66 10 74 8 80 10C76 16 69 19 62 18Z"/><path d="M104 14H150"/>`;
  files["corner.svg"] = svg("0 0 160 160", foil("g", 0, 0, 160, 160),
    `<g fill="none" stroke="url(#g)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">` +
    fan +
    `<path d="M14 52A38 38 0 0 1 52 14"/><path d="M14 60A46 46 0 0 1 60 14" stroke-dasharray="0 5" stroke-width="2.2"/>` +
    scroll + `<g transform="matrix(0 1 1 0 0 0)">${scroll}</g>` +
    `</g><g fill="url(#g)"><circle cx="14" cy="14" r="5"/><circle cx="154" cy="14" r="2.2"/><circle cx="14" cy="154" r="2.2"/>` +
    `<circle cx="66" cy="66" r="2.4"/><circle cx="76" cy="76" r="1.5"/></g>`);
}

/* ---- Crest: a beaded double ring with a lotus crown, a drop below and a
   leaf either side. Ganesh sits in the middle: public/hero/ganesha-mask.png
   (made by scripts/ganesha-mask.py) filled with gold foil in CSS. ---- */
{
  const petal = `<path d="M0 0C6-7 6-18 0-27C-6-18-6-7 0 0Z"/>`;
  const lotus = [[-56, 0.7], [-28, 0.85], [28, 0.85], [56, 0.7], [0, 1]]
    .map(([a, s]) => `<g transform="translate(0 -88) rotate(${a}) scale(${s})">${petal}</g>`).join("");
  // a ring with a gap at the top, where the lotus sits
  const arc = (r, gap = 17) => {
    const x = f(gap), y = f(-Math.sqrt(r * r - gap * gap));
    return `M${x} ${y}A${r} ${r} 0 1 1 ${-x} ${y}`;
  };
  const leaf = (s) => `<path d="M${s * 90} 0C${s * 97}-7 ${s * 106}-7 ${s * 114} 0C${s * 106} 7 ${s * 97} 7 ${s * 90} 0Z"/>`;
  files["crest.svg"] = svg("-120 -128 240 244",
    foil("g", -120, -128, 120, 116) +
    `<radialGradient id="glow"><stop offset="0" stop-color="#ffd99a" stop-opacity=".2"/><stop offset=".75" stop-color="#ffd99a" stop-opacity=".05"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient>`,
    `<circle r="80" fill="url(#glow)"/>` +
    `<g fill="none" stroke="url(#g)">` +
    `<path d="${arc(88)}" stroke-width="1.5"/><path d="${arc(80)}" stroke-width=".9"/>` +
    `<path d="${arc(84, 20)}" stroke-width="2.3" stroke-dasharray="0 5.25" stroke-linecap="round"/>` +
    `<circle r="73" stroke-width=".5" opacity=".7"/>` +
    `</g>` +
    `<g fill="url(#g)">${lotus}<circle cy="-121" r="2.4"/>` +
    `<path d="M0 84L7 94L0 106L-7 94Z"/><circle cy="112" r="2"/>` +
    leaf(1) + leaf(-1) + `<circle cx="117" r="1.8"/><circle cx="-117" r="1.8"/></g>`);
}

/* ---- Brass lantern on a long chain (CSS shows more or less chain) ---- */
{
  let chain = "";
  for (let y = 4, i = 0; y < 250; y += 9, i++) {
    chain += i % 2
      ? `<ellipse cx="30" cy="${y}" rx="1.4" ry="4.6"/>`
      : `<ellipse cx="30" cy="${y}" rx="3" ry="4.6"/>`;
  }
  let jali = "";
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      const x = 18 + col * 8 + (row % 2) * 4, y = 296 + row * 9;
      if (x < 50) jali += `<path d="M${x} ${y - 3}l3 3-3 3-3-3z"/>`;
    }
  }
  files["lantern.svg"] = svg("0 0 60 400",
    foil("g", 0, 240, 60, 400) +
    `<radialGradient id="lamp" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".45" stop-color="#f0a24a"/><stop offset="1" stop-color="#7a2414"/></radialGradient>` +
    `<radialGradient id="halo"><stop offset="0" stop-color="#ffc66b" stop-opacity=".45"/><stop offset="1" stop-color="#ffc66b" stop-opacity="0"/></radialGradient>`,
    `<circle cx="30" cy="316" r="44" fill="url(#halo)"/>` +
    `<g fill="none" stroke="#caa04d" stroke-width="1.3">${chain}</g>` +
    `<circle cx="30" cy="254" r="4" fill="none" stroke="url(#g)" stroke-width="1.8"/>` +
    // dome cap with finial
    `<path d="M30 258l2 6h-4z" fill="url(#g)"/>` +
    `<path d="M13 284C13 270 21 263 30 262C39 263 47 270 47 284Z" fill="url(#g)"/>` +
    `<path d="M17 278H43" stroke="#8a6420" stroke-width=".8"/>` +
    `<rect x="9" y="284" width="42" height="5" rx="1.5" fill="url(#g)"/>` +
    // glowing body behind a gold jali
    `<path d="M12 289C6 306 6 326 15 344H45C54 326 54 306 48 289Z" fill="url(#lamp)" stroke="url(#g)" stroke-width="1.6"/>` +
    `<g fill="#6b2a12" opacity=".55">${jali}</g>` +
    `<path d="M30 291V343M20 292C16 308 16 326 21 343M40 292C44 308 44 326 39 343" fill="none" stroke="url(#g)" stroke-width="1.1"/>` +
    `<rect x="12" y="343" width="36" height="5" rx="1.5" fill="url(#g)"/>` +
    // base, ruby drop and tassel
    `<path d="M15 348H45L30 368Z" fill="url(#g)"/>` +
    `<circle cx="30" cy="372" r="4" fill="#be123c" stroke="url(#g)" stroke-width="1.4"/>` +
    `<g stroke="url(#g)" stroke-width="1" stroke-linecap="round"><path d="M30 376V398M27 376L24 396M33 376L36 396M28.5 376L27 398M31.5 376L33 398"/></g>`);
}

/* ---- Kalash finial on the apex of the arch ---- */
files["finial.svg"] = svg("0 0 40 64", foil("g", 0, 0, 40, 64),
  `<g fill="url(#g)"><path d="M20 1C24 7 24 13 20 17C16 13 16 7 20 1Z"/><circle cx="20" cy="21" r="3"/>` +
  `<ellipse cx="20" cy="32" rx="8.5" ry="7.5"/><rect x="14" y="38" width="12" height="3" rx="1"/>` +
  `<path d="M6 48C10 40 30 40 34 48C28 45 12 45 6 48Z"/><path d="M12 47C15 42 25 42 28 47Z"/></g>` +
  `<path d="M20 48V64" stroke="url(#g)" stroke-width="1.6"/>`);

/* ---- Scalloped edge where the cover meets the page (repeats sideways) ---- */
files["edge.svg"] = svg("0 0 36 16", foil("g", 0, 0, 36, 16),
  `<path d="M0 16V11C6 3 12 3 18 11C24 3 30 3 36 11V16Z" fill="#f6e7d2"/>` +
  `<path d="M0 11C6 3 12 3 18 11C24 3 30 3 36 11" fill="none" stroke="url(#g)" stroke-width="1.4"/>` +
  `<circle cx="18" cy="5" r="1.2" fill="url(#g)"/>`);

/* ---- Scalloped edge of a burgundy band (the band below, ivory above);
   flipped in CSS for the band's bottom edge. Fill = the band's edge colour. ---- */
files["edge-wine.svg"] = svg("0 0 36 16", foil("g", 0, 0, 36, 16),
  `<path d="M0 16V11C6 3 12 3 18 11C24 3 30 3 36 11V16Z" fill="#3a0e17"/>` +
  `<path d="M0 11C6 3 12 3 18 11C24 3 30 3 36 11" fill="none" stroke="url(#g)" stroke-width="1.4"/>` +
  `<circle cx="18" cy="5" r="1.2" fill="url(#g)"/>`);

/* ---- Lotus ornament above each section title: the crest's lotus between
   two fine tendrils. A deeper foil, so it reads on ivory and burgundy. ---- */
{
  const deep = `<linearGradient id="d" gradientUnits="userSpaceOnUse" x1="-60" y1="-26" x2="60" y2="8">` +
    `<stop offset="0" stop-color="#8a6418"/><stop offset=".25" stop-color="#d9b45a"/><stop offset=".45" stop-color="#9c7322"/>` +
    `<stop offset=".62" stop-color="#e6c77a"/><stop offset=".8" stop-color="#8f671c"/><stop offset="1" stop-color="#c9a24a"/></linearGradient>`;
  const petal = `<path d="M0 0C5-6 5-15 0-22C-5-15-5-6 0 0Z"/>`;
  const lotus = [[-60, 0.7], [-30, 0.85], [30, 0.85], [60, 0.7], [0, 1]]
    .map(([a, sc]) => `<g transform="rotate(${a}) scale(${sc})">${petal}</g>`).join("");
  const tendril = `<path d="M12 2C24 6 34-3 46 1C52 3 56 2 59 0"/><path d="M27 1C31-4 37-5 41-3C38 1 33 3 27 1Z" fill="url(#d)"/>`;
  files["lotus.svg"] = svg("-62 -26 124 32", deep,
    `<g fill="none" stroke="url(#d)" stroke-width="1.2" stroke-linecap="round">${tendril}<g transform="scale(-1 1)">${tendril}</g></g>` +
    `<g fill="url(#d)">${lotus}<circle cy="-25" r="1.6"/><circle cx="59.5" r="1.4"/><circle cx="-59.5" r="1.4"/><path d="M-9 2H9L0 5Z"/></g>`);
}

for (const [name, body] of Object.entries(files)) {
  writeFileSync(join(OUT, name), body);
  console.log(`public/hero/${name}  ${(body.length / 1024).toFixed(1)} KB`);
}

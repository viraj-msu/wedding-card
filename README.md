# Rutul & Bhumika – wedding invitation

A bilingual (English / ગુજરાતી) digital wedding invitation built with Next.js.

- English: `/`  ·  Gujarati: `/gu` (share this link with Gujarati-speaking guests)
- Both pages are pre-built as static HTML, so they load fast even on slow connections.

## Run it on your computer

```bash
npm install
npm run dev        # open http://localhost:3000  (and /gu)
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project**, import the repository and press **Deploy**.
   No settings are needed; Vercel detects Next.js automatically.

Or, without GitHub: `npx vercel` (preview) and then `npx vercel --prod`.

The WhatsApp preview card's full web address is filled in automatically from your Vercel
production domain. If you add a custom domain, set the environment variable
`NEXT_PUBLIC_SITE_URL` (e.g. `https://rutulwedsbhumika.com`) in Vercel → Project → Settings →
Environment Variables, then redeploy.

## Where to change things

| What | File |
|---|---|
| Wedding date (countdown), WhatsApp number, map links, hashtag, music file | `content/config.ts` |
| All page text, in English and Gujarati | `content/strings.ts` |
| Events (name, date, time, venue, description) | `content/events.ts` |
| Photos | `assets/` + `components/Gallery.tsx` |
| Music | replace `public/music.mp3` |
| WhatsApp preview picture (1200 × 630) | `public/share-card.jpg` |
| Colours, sizes, layout | `app/globals.css` (design tokens at the top) |
| Fonts | `app/[lang]/layout.tsx` |

**Before sharing:** set `WHATSAPP_NUMBER` in `content/config.ts` (country code + number, digits
only, e.g. `919876543210`) so RSVPs come straight to you.

## How it is built

- `app/[lang]/` – one route that builds both languages; `next.config.ts` serves English at `/`.
- `components/` – one file per section (Cover, Countdown, Events, Venues, Gallery, Rsvp, Footer),
  plus the cover art (`HeroArt.tsx`), ornaments, map, language switch and music button.
- The cover ("royal maroon & gold foil", `Cover.tsx`) is layered: a burgundy damask wall → a gold-framed
  arch (`HeroArt.tsx`) → a gold Ganesh crest with "Shree Ganeshay Namah" above the gold-foil names → brass lanterns in front, all
  inside a fine gold frame with a scalloped edge. As you scroll, the arch drifts back and the lanterns
  come forward. That is a pure-CSS scroll-driven animation (no JavaScript, runs off the main thread),
  so it stays smooth on phones; browsers without support, and visitors who prefer reduced motion,
  see a still scene.
- The rest of the page carries the cover's look. Ivory sections sit on a faint gold damask, with a gold
  lotus above each title. The countdown, event cards and RSVP card are burgundy panels in a double gold
  line, with gold-foil headings. Venues and the footer are burgundy damask bands with scalloped edges.
  Gallery photos sit in the cover's arch, and buttons are gold foil.
- The ornaments in `public/hero/` (crest, lantern, corners, pattern, paper, finial, edges, lotus) are static SVGs,
  painted once by the browser. To change them, edit `scripts/hero-art.mjs` and run
  `node scripts/hero-art.mjs`.
- The Ganesh in the crest is the shape of `public/ganesha.png`, filled with the site's gold foil in
  CSS. After replacing that image, run `python scripts/ganesha-mask.py` (needs Pillow) to rebuild
  `public/hero/ganesha-mask.png`.
- Switching language inside the page is instant (music keeps playing) and updates the address bar.
- Fonts are self-hosted via `next/font`: EB Garamond + Great Vibes for English, Anek Gujarati (text) +
  Noto Serif Gujarati ExtraBold (names & headings) for Gujarati; the Gujarati fonts download only
  when Gujarati is shown.
- Photos go through `next/image` (resized, WebP/AVIF, blurred placeholder while loading).
- Every animation respects the phone's "reduce motion" setting.

`static-html/` holds the earlier single-file version of the invitation, kept for reference; it is
not part of the Next.js site.

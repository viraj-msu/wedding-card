/* ================================================================
   CONFIG – the values you will most likely want to change.
   ================================================================ */

/** Start of the wedding day in India time, so the countdown is correct
 *  for guests anywhere in the world. */
export const WEDDING_DATE = "2027-01-29T00:00:00+05:30";

/** WhatsApp number that receives RSVPs: country code + number, digits only,
 *  e.g. "919876543210". Leave empty ("") and WhatsApp asks the guest which
 *  chat to send the reply to. */
export const WHATSAPP_NUMBER = "";

/** Background music (file in /public). Plays only after a guest taps the button. */
export const MUSIC_SRC = "/music.mp3";

/** Hashtag shown in the footer (same in both languages). */
export const HASHTAG = "#RutulWedsBhumika";

/** Google Maps links for the two venues. */
export const MAPS = {
  kabir: "https://maps.app.goo.gl/GGCqbXKJpKFhPLwC9",
  jalaram: "https://maps.app.goo.gl/Gw3t4s9zTzEPUGXWA",
} as const;

/** Address of the live site. On Vercel this is filled in automatically from
 *  your production domain; set NEXT_PUBLIC_SITE_URL to override it (for
 *  example after adding a custom domain). Used for the WhatsApp preview card. */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

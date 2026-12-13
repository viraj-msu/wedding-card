/* ================================================================
   TEXT – every word on the page, in English and Gujarati.
   Edit a line here and it changes everywhere it is used.
   Event details live in content/events.ts.
   ================================================================ */

import type { Lang } from "./i18n";

const en = {
  meta: {
    title: "Rutul & Bhumika · 29 January 2027",
    description:
      "Rutul and Bhumika are getting married on Friday, 29 January 2027. Join us for Haldi, DJ night, Grah shanti, lunch and the Varyatra.",
    ogTitle: "Rutul & Bhumika are getting married 💍",
    ogDescription:
      "Friday, 29 January 2027. Three days of celebration – we would love you there. Tap to view the invitation.",
    ogImageAlt: "Wedding invitation for Rutul and Bhumika, 29 January 2027",
  },
  skip: "Skip to main content",
  nav: { changeLanguage: "Change language:" },
  music: { label: "Background music" },

  cover: {
    eyebrow: "Together with their families",
    invocation: "Shree Ganeshay Namah", // under the Ganesh crest
    groom: "Rutul",
    bride: "Bhumika",
    invite: "invite you to celebrate their wedding and the beginning of their forever",
    date: "Friday · 29 January 2027",
    scroll: "Scroll to continue",
  },

  countdown: {
    eyebrow: "Save the date",
    title: "Counting the days",
    whenBefore: "until our wedding day, ",
    whenDate: "Friday, 29 January 2027",
    whenAfter: "",
    timerLabel: "Time remaining until the wedding",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    done: "Today, we say “I do”!",
  },

  events: {
    eyebrow: "The celebrations",
    title: "Wedding events",
    lead: "Three days, five occasions – we would love to have you at every one.",
    date: "Date",
    time: "Time",
    venue: "Venue",
    directions: "Directions",
    directionsTo: " to {place} (opens in a new tab)",
  },

  venues: {
    eyebrow: "Where to find us",
    title: "The venues",
    open: "Open in Maps",
    openTo: ": {place} (opens in a new tab)",
    kabir: { events: "Haldi · DJ night · Varyatra", name: "Kabir Nagar", address: "Feeder Road, Bilimora" },
    jalaram: { events: "Grah shanti · Lunch", name: "Jalaram Hall", address: "Somnath Road, Bilimora" },
    mapLabel: "Illustrated map of Bilimora marking Kabir Nagar and Jalaram Hall",
    mapTown: "Bilimora",
  },

  gallery: {
    eyebrow: "Moments",
    title: "Gallery",
    photo1: "Rutul and Bhumika smiling at each other by the sea, with the sun low behind them",
    photo2: "Rutul and Bhumika standing together barefoot on the beach",
  },

  footer: {
    thanks: "Thank you for being part of our story.",
    signature: "Rutul & Bhumika",
    small: "Share your photos with our hashtag so we can relive every moment.",
  },
};

export type Strings = typeof en;

const gu: Strings = {
  meta: {
    title: "રૂતુલ & ભૂમિકા · ૨૯ જાન્યુઆરી ૨૦૨૭",
    description:
      "રૂતુલ અને ભૂમિકાના શુભ લગ્ન શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭ના રોજ છે. હલ્દી, ડીજે નાઈટ, ગ્રહશાંતિ, ભોજન અને વરયાત્રામાં પધારશો.",
    ogTitle: "રૂતુલ & ભૂમિકાના શુભ લગ્ન 💍",
    ogDescription: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭. આમંત્રણ જોવા ટૅપ કરો.",
    ogImageAlt: "રૂતુલ અને ભૂમિકાના લગ્નનું આમંત્રણ, ૨૯ જાન્યુઆરી ૨૦૨૭",
  },
  skip: "મુખ્ય માહિતી પર જાઓ",
  nav: { changeLanguage: "ભાષા બદલો:" },
  music: { label: "પૃષ્ઠભૂમિ સંગીત" },

  cover: {
    eyebrow: "પરિવારજનોના આશીર્વાદ સાથે",
    invocation: "શ્રી ગણેશાય નમઃ",
    groom: "રૂતુલ",
    bride: "ભૂમિકા",
    invite: "આપને તેમના લગ્નોત્સવમાં પધારવા ભાવભર્યું આમંત્રણ પાઠવે છે",
    date: "શુક્રવાર · ૨૯ જાન્યુઆરી ૨૦૨૭",
    scroll: "આગળ જોવા સ્ક્રોલ કરો",
  },

  countdown: {
    eyebrow: "તારીખ યાદ રાખજો",
    title: "શુભ ઘડીની પ્રતીક્ષા",
    whenBefore: "લગ્નના શુભ દિવસ, ",
    whenDate: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
    whenAfter: " સુધી",
    timerLabel: "લગ્ન સુધી બાકી સમય",
    days: "દિવસ",
    hours: "કલાક",
    minutes: "મિનિટ",
    seconds: "સેકન્ડ",
    done: "આજે અમારા શુભ લગ્ન છે!",
  },

  events: {
    eyebrow: "ઉજવણી",
    title: "શુભ પ્રસંગો",
    lead: "ત્રણ દિવસ, પાંચ પ્રસંગો – દરેક પ્રસંગે આપની ઉપસ્થિતિ પ્રાર્થનીય છે.",
    date: "તારીખ",
    time: "સમય",
    venue: "સ્થળ",
    directions: "રસ્તો જુઓ",
    directionsTo: " – {place} (નવા ટૅબમાં ખૂલશે)",
  },

  venues: {
    eyebrow: "સ્થળની માહિતી",
    title: "પ્રસંગ સ્થળો",
    open: "નકશામાં જુઓ",
    openTo: ": {place} (નવા ટૅબમાં ખૂલશે)",
    kabir: { events: "હલ્દી · ડીજે નાઈટ · વરયાત્રા", name: "કબીર નગર", address: "ફીડર રોડ, બીલીમોરા" },
    jalaram: { events: "ગ્રહશાંતિ · ભોજન", name: "જલારામ હૉલ", address: "સોમનાથ રોડ, બીલીમોરા" },
    mapLabel: "બીલીમોરાનો ચિત્રાત્મક નકશો, જેમાં કબીર નગર અને જલારામ હૉલ દર્શાવેલ છે",
    mapTown: "બીલીમોરા",
  },

  gallery: {
    eyebrow: "યાદગાર પળો",
    title: "ફોટો ગેલેરી",
    photo1: "દરિયાકિનારે એકબીજા સામે સ્મિત કરતાં રૂતુલ અને ભૂમિકા, પાછળ નીચો સૂરજ",
    photo2: "દરિયાકિનારે સાથે ઊભેલાં રૂતુલ અને ભૂમિકા",
  },

  footer: {
    thanks: "અમારી ખુશીમાં સહભાગી થવા બદલ આપનો આભાર.",
    signature: "રૂતુલ & ભૂમિકા",
    small: "આ હેશટૅગ સાથે આપના ફોટા શેર કરજો, જેથી દરેક પળ ફરી માણી શકીએ.",
  },
};

export const STRINGS: Record<Lang, Strings> = { en, gu };

/** Fills "{place}"-style blanks: fill("to {place}", { place: "Kabir Nagar" }). */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

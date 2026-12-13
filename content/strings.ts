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
      "Rutul and Bhumika are getting married on Friday, 29 January 2027. Join us for Haldi, DJ night, Grah shanti, lunch and the Varyatra. RSVP inside.",
    ogTitle: "Rutul & Bhumika are getting married 💍",
    ogDescription:
      "Friday, 29 January 2027. Three days of celebration – we would love you there. Tap to view the invitation and RSVP.",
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

  rsvp: {
    eyebrow: "Kindly reply by 15 January 2027",
    title: "RSVP",
    lead: "We would love to know if you can join us, so we can plan the celebrations (and the seating!).",
    name: "Your name",
    namePlaceholder: "e.g. Priya Sharma",
    joining: "Will you be joining us?",
    yes: "Joyfully accepts",
    no: "Regretfully declines",
    guests: "Number of guests",
    guestsHint: "(including you)",
    message: "A message for the couple",
    messageHint: "(optional)",
    messagePlaceholder: "Blessings, song requests, dietary needs…",
    submit: "Reply on WhatsApp",
    note: "Opens WhatsApp with your reply ready – just tap send. Nothing is saved on this page.",
    status: "Opening WhatsApp… tap send there to confirm your reply.",
    // Browser warnings ("" = use the browser's own wording)
    needName: "",
    needChoice: "",
  },

  /** The WhatsApp message a guest sends. */
  whatsapp: {
    title: "RSVP for Rutul & Bhumika’s wedding 💍",
    name: "Name: ",
    attending: "Attending: ",
    yes: "Yes, joyfully! 🎉",
    no: "Sadly, I can’t make it 🙏",
    guests: "Guests: ",
    message: "Message: ",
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
    ogDescription: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭. આમંત્રણ જોવા અને જવાબ આપવા ટૅપ કરો.",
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

  rsvp: {
    eyebrow: "કૃપા કરી ૧૫ જાન્યુઆરી ૨૦૨૭ સુધીમાં જણાવશો",
    title: "હાજરીની જાણ",
    lead: "આપ પધારી શકશો કે નહીં તે જણાવશો, જેથી અમે ઉજવણીની (અને બેઠક વ્યવસ્થાની!) તૈયારી કરી શકીએ.",
    name: "આપનું નામ",
    namePlaceholder: "દા.ત. પ્રિયા પટેલ",
    joining: "શું આપ પધારશો?",
    yes: "હા, જરૂર આવીશ",
    no: "માફ કરશો, આવી શકીશ નહીં",
    guests: "મહેમાનોની સંખ્યા",
    guestsHint: "(આપ સહિત)",
    message: "નવદંપતી માટે શુભેચ્છા સંદેશ",
    messageHint: "(વૈકલ્પિક)",
    messagePlaceholder: "આશીર્વાદ, શુભેચ્છા, ભોજન સંબંધી જરૂરિયાત…",
    submit: "WhatsApp પર જવાબ આપો",
    note: "આપનો જવાબ તૈયાર સાથે WhatsApp ખૂલશે – ફક્ત Send દબાવો. આ પેજ પર કોઈ માહિતી સાચવવામાં આવતી નથી.",
    status: "WhatsApp ખૂલી રહ્યું છે… જવાબ મોકલવા ત્યાં Send દબાવો.",
    needName: "કૃપા કરી આપનું નામ લખો.",
    needChoice: "કૃપા કરી એક વિકલ્પ પસંદ કરો.",
  },

  whatsapp: {
    title: "રૂતુલ & ભૂમિકાના લગ્ન માટે જવાબ 💍",
    name: "નામ: ",
    attending: "હાજરી: ",
    yes: "હા, જરૂર આવીશ! 🎉",
    no: "માફ કરશો, આવી શકીશ નહીં 🙏",
    guests: "મહેમાનો: ",
    message: "સંદેશ: ",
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

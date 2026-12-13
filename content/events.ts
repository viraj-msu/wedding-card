/* ================================================================
   EVENTS – one entry per ceremony, shown in this order.
   - start:    machine-readable date/time (India time, +05:30)
   - place:    which venue the "Directions" link opens (see MAPS in config.ts)
   - featured: highlights the card with a rose border
   In titles, letters wrapped in {{ }} are drawn closer together; the
   script font spaces capitals like "DJ" far apart.
   ================================================================ */

import type { Lang } from "./i18n";
import type { MAPS } from "./config";

export type WeddingEvent = {
  id: string;
  start: string;
  place: keyof typeof MAPS;
  featured?: boolean;
  text: Record<Lang, { title: string; blurb: string; date: string; time: string; venue: string }>;
};

export const EVENTS: WeddingEvent[] = [
  {
    id: "haldi",
    start: "2027-01-27T09:00+05:30",
    place: "kabir",
    text: {
      en: {
        title: "Haldi",
        blurb: "Turmeric, marigolds and blessings for the groom-to-be.",
        date: "Wednesday, 27 January 2027",
        time: "9:00 AM onwards",
        venue: "Kabir Nagar, Feeder Road, Bilimora",
      },
      gu: {
        title: "હલ્દી",
        blurb: "વરરાજા માટે હળદર, ગલગોટાનાં ફૂલ અને આશીર્વાદ.",
        date: "બુધવાર, ૨૭ જાન્યુઆરી ૨૦૨૭",
        time: "સવારે ૯:૦૦ વાગ્યાથી",
        venue: "કબીર નગર, ફીડર રોડ, બીલીમોરા",
      },
    },
  },
  {
    id: "dj-night",
    start: "2027-01-28T20:00+05:30",
    place: "kabir",
    text: {
      en: {
        title: "{{DJ}} night",
        blurb: "Music and dancing the night before the wedding.",
        date: "Thursday, 28 January 2027",
        time: "8:00 PM onwards",
        venue: "Kabir Nagar, Feeder Road, Bilimora",
      },
      gu: {
        title: "ડીજે નાઈટ",
        blurb: "લગ્નની આગલી રાતે સંગીત અને નાચગાન.",
        date: "ગુરુવાર, ૨૮ જાન્યુઆરી ૨૦૨૭",
        time: "રાત્રે ૮:૦૦ વાગ્યાથી",
        venue: "કબીર નગર, ફીડર રોડ, બીલીમોરા",
      },
    },
  },
  {
    id: "grah-shanti",
    start: "2027-01-29T08:00+05:30",
    place: "jalaram",
    text: {
      en: {
        title: "Grah shanti",
        blurb: "Prayers for peace and blessings to begin the wedding day.",
        date: "Friday, 29 January 2027",
        time: "8:00 AM",
        venue: "Jalaram Hall, Somnath Road, Bilimora",
      },
      gu: {
        title: "ગ્રહશાંતિ",
        blurb: "શાંતિ અને આશીર્વાદ માટેની પૂજાથી લગ્નના દિવસની શરૂઆત.",
        date: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
        time: "સવારે ૮:૦૦ વાગ્યે",
        venue: "જલારામ હૉલ, સોમનાથ રોડ, બીલીમોરા",
      },
    },
  },
  {
    id: "lunch",
    start: "2027-01-29T11:30+05:30",
    place: "jalaram",
    text: {
      en: {
        title: "Lunch",
        blurb: "A meal together with family and friends.",
        date: "Friday, 29 January 2027",
        time: "11:30 AM",
        venue: "Jalaram Hall, Somnath Road, Bilimora",
      },
      gu: {
        title: "ભોજન",
        blurb: "પરિવારજનો અને મિત્રો સાથે ભોજન.",
        date: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
        time: "સવારે ૧૧:૩૦ વાગ્યે",
        venue: "જલારામ હૉલ, સોમનાથ રોડ, બીલીમોરા",
      },
    },
  },
  {
    id: "varyatra",
    start: "2027-01-29T16:00+05:30",
    place: "kabir",
    featured: true,
    text: {
      en: {
        title: "Varyatra",
        blurb: "The groom’s wedding procession sets off for Degam.",
        date: "Friday, 29 January 2027",
        time: "4:00 PM",
        venue: "From Kabir Nagar, Feeder Road, Bilimora to Degam",
      },
      gu: {
        title: "વરયાત્રા",
        blurb: "વરરાજાની જાન દેગામ જવા પ્રસ્થાન કરશે.",
        date: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
        time: "સાંજે ૪:૦૦ વાગ્યે",
        venue: "કબીર નગર, ફીડર રોડ, બીલીમોરાથી દેગામ",
      },
    },
  },
];

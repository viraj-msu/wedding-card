/* Root layout for both languages ("/" → en, "/gu" → gu).
   Sets <html lang>, loads the fonts and writes the share-preview tags. */

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Anek_Gujarati, EB_Garamond, Great_Vibes, Noto_Serif_Gujarati } from "next/font/google";
import { HTML_LANG, LANGS, LANG_PATH, isLang } from "@/content/i18n";
import { STRINGS } from "@/content/strings";
import { siteUrl } from "@/content/config";
import "../globals.css";

/* ---------- Fonts (self-hosted by Next.js; no requests to Google) ----------
   English:  EB Garamond (text) + Great Vibes (script names & headings).
   Gujarati: Anek Gujarati (text) + Noto Serif Gujarati ExtraBold (names &
   headings, in the style of traditional printed wedding cards).
   The Gujarati fonts are not preloaded: browsers fetch them only when
   Gujarati text is on screen, so English readers never download them. */
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--nf-eb-garamond",
});
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--nf-great-vibes" });
const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati"],
  weight: "800",
  variable: "--nf-noto-serif-gujarati",
  preload: false,
});
const anekGujarati = Anek_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600"],
  variable: "--nf-anek-gujarati",
  preload: false,
});
const fontVariables = [ebGaramond, greatVibes, notoSerifGujarati, anekGujarati].map((f) => f.variable).join(" ");

/* Both languages are built ahead of time; any other path is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3a0e17",   // the burgundy of the cover
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang].meta;
  return {
    metadataBase: siteUrl(),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: LANG_PATH[lang],
      languages: { "en-IN": LANG_PATH.en, gu: LANG_PATH.gu },
    },
    openGraph: {
      type: "website",
      siteName: "Rutul & Bhumika",
      locale: lang === "gu" ? "gu_IN" : "en_IN",
      url: LANG_PATH[lang],
      title: t.ogTitle,
      description: t.ogDescription,
      images: [{ url: "/share-card.jpg", width: 1200, height: 630, alt: t.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title: t.ogTitle, description: t.ogDescription, images: ["/share-card.jpg"] },
    icons: { icon: "/icon.svg" },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={HTML_LANG[lang]} className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Flags that JavaScript is running (enables the scroll-reveal and the floating buttons) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

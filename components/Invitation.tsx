"use client";

/* The whole invitation, in page order. */

import { useEffect } from "react";
import { LanguageProvider, useLang } from "./LanguageProvider";
import { OrnamentSprite } from "./Ornaments";
import { LanguageButton, MusicButton } from "./FloatingControls";
import Cover from "./Cover";
import Countdown from "./Countdown";
import Events from "./Events";
import Venues from "./Venues";
import Gallery from "./Gallery";
import Rsvp from "./Rsvp";
import Footer from "./Footer";
import type { Lang } from "@/content/i18n";

/** Sections drift in as they scroll into view. The hidden starting state
 *  only exists in CSS for people who allow motion (see .reveal). */
function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Page() {
  const { t } = useLang();
  useRevealOnScroll();
  return (
    <>
      <OrnamentSprite />
      <a className="skip-link" href="#main">{t.skip}</a>
      <LanguageButton />
      <MusicButton />

      <Cover />
      <main id="main">
        <Countdown />
        <Events />
        <Venues />
        <Gallery />
        <Rsvp />
      </main>
      <Footer />
    </>
  );
}

export default function Invitation({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider initialLang={lang}>
      <Page />
    </LanguageProvider>
  );
}

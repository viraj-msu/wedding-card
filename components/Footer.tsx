"use client";

/* 7. FOOTER – thank-you line, gold-foil signature and hashtag, on the
   cover's burgundy damask. */

import { useLang } from "./LanguageProvider";
import { Divider } from "./Ornaments";
import { HASHTAG } from "@/content/config";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <img className="footer-lotus" src="/hero/lotus.svg" alt="" decoding="async" draggable={false} />
      <p className="thanks">{t.footer.thanks}</p>
      <p className="signature">{t.footer.signature}</p>
      <Divider />
      <p className="hashtag">{HASHTAG}</p>
      <p className="footer-small">{t.footer.small}</p>
    </footer>
  );
}

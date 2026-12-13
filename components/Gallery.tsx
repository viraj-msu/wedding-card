"use client";

/* 5. GALLERY – portrait photos in the cover's arch, with its beaded gold frame.
   Photos live in /assets. next/image resizes them, serves modern formats
   (WebP/AVIF) and shows a soft blurred preview while each one loads.
   To add a photo: put it in /assets, import it below, add it to PHOTOS,
   and add its description to `gallery` in content/strings.ts. */

import Image, { type StaticImageData } from "next/image";
import { useLang } from "./LanguageProvider";
import { PhotoArchClip, PhotoArchFrame } from "./HeroArt";
import type { Strings } from "@/content/strings";
import photo1 from "@/assets/rutul-bhumika-1.jpg";
import photo2 from "@/assets/rutul-bhumika-2.jpg";

const PHOTOS: { src: StaticImageData; alt: keyof Strings["gallery"] }[] = [
  { src: photo1, alt: "photo1" },
  { src: photo2, alt: "photo2" },
];

export default function Gallery() {
  const { t } = useLang();
  return (
    <section className="section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.gallery.eyebrow}</p>
          <h2 className="section-title" id="gallery-title">{t.gallery.title}</h2>
        </div>

        <PhotoArchClip />
        <ul className="gallery reveal">
          {PHOTOS.map((photo) => (
            <li key={photo.alt}>
              <div className="photo">
                <Image
                  src={photo.src}
                  alt={t.gallery[photo.alt]}
                  placeholder="blur"
                  sizes="(min-width: 1200px) 21rem, (min-width: 768px) 18rem, 17rem"
                />
              </div>
              <PhotoArchFrame />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

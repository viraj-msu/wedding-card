"use client";

/* 3. EVENTS – vertical timeline built from content/events.ts. */

import { Fragment } from "react";
import { useLang } from "./LanguageProvider";
import { EVENTS } from "@/content/events";
import { MAPS } from "@/content/config";
import { fill } from "@/content/strings";

/** Draws letters wrapped in {{ }} closer together (e.g. "{{DJ}} night"). */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{\{.*?\}\})/).map((part, i) =>
        part.startsWith("{{") ? (
          <span className="tight" key={i}>{part.slice(2, -2)}</span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function Events() {
  const { t, lang } = useLang();
  return (
    <section className="section" id="events" aria-labelledby="events-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t.events.eyebrow}</p>
          <h2 className="section-title" id="events-title">{t.events.title}</h2>
          <p className="lead">{t.events.lead}</p>
        </div>

        <ol className="timeline">
          {EVENTS.map((event) => {
            const text = event.text[lang];
            const placeName = t.venues[event.place].name;
            return (
              <li key={event.id} className={`event${event.featured ? " event--featured" : ""} reveal`}>
                <article className="event-card" aria-labelledby={`ev-${event.id}`}>
                  <h3 className="event-title" id={`ev-${event.id}`}>
                    <Title text={text.title} />
                  </h3>
                  <p className="event-blurb">{text.blurb}</p>
                  <dl className="event-details">
                    <div>
                      <dt>{t.events.date}</dt>
                      <dd><time dateTime={event.start.slice(0, 10)}>{text.date}</time></dd>
                    </div>
                    <div>
                      <dt>{t.events.time}</dt>
                      <dd><time dateTime={event.start}>{text.time}</time></dd>
                    </div>
                    <div>
                      <dt>{t.events.venue}</dt>
                      <dd>
                        {text.venue} ·{" "}
                        <a href={MAPS[event.place]} target="_blank" rel="noopener">
                          {t.events.directions}
                          <span className="visually-hidden">{fill(t.events.directionsTo, { place: placeName })}</span>
                        </a>
                      </dd>
                    </div>
                  </dl>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

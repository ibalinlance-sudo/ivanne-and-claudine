"use client";
import { useEffect, useRef, useState } from "react";
import { defaultWedding } from "@/lib/wedding";
import { useWedding } from "./WeddingProvider";

const SPOTLIGHT_MS = 2800;

/** "FAQs": a fanned row of small photos, a title, and the questions as cards that open to show their answer. */
export default function Reminders() {
  const wedding = useWedding();
  const r = { ...defaultWedding.reminders, ...wedding.reminders };
  const items = (r.items ?? []).filter((it) => it.title || it.text);
  const photos = (r.photos ?? []).filter(Boolean).slice(0, 6);

  // The photos are dealt out of a stack once the row scrolls into view, then a "spotlight" moves from photo to photo:
  // the lit one rises, straightens and catches a sheen of light. Hover / tap a photo to bring it forward yourself.
  const row = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(-1);
  const [held, setHeld] = useState(false);
  // the question whose answer is showing (-1 = all closed); the first one starts open
  const [open, setOpen] = useState(0);
  const cards = useRef<(HTMLElement | null)[]>([]);
  // open one question (closing the one that was open); once it has slid open, make sure the whole answer is in view —
  // closing a long answer above it can otherwise leave the new one half off screen
  const toggle = (i: number) => {
    const opening = open !== i;
    setOpen(opening ? i : -1);
    if (!opening) return;
    setTimeout(() => {
      const el = cards.current[i];
      if (!el) return;
      const r = el.getBoundingClientRect(), top = 84, room = window.innerHeight - 16;
      const by = r.top < top ? r.top - top : r.bottom > room ? Math.min(r.bottom - room, r.top - top) : 0;
      if (by) window.scrollBy({ top: by, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 520);
  };
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || held || photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // first spotlight after the deal has finished
    const start = setTimeout(() => setActive((a) => (a + 1) % photos.length), active < 0 ? 900 + photos.length * 110 : SPOTLIGHT_MS);
    return () => clearTimeout(start);
  }, [inView, held, active, photos.length]);
  return (
    <section id="reminders" className="section reminders grain">
      <div className="container gr">
        {photos.length > 0 && (
          <div ref={row} className={`gr-photos ${seen ? "is-dealt" : ""}`} aria-hidden onMouseLeave={() => setHeld(false)}>
            {photos.map((src, i) => (
              <span key={src + i} className={`gr-photo ${i === active ? "is-lit" : ""}`}
                style={{ "--i": i - (photos.length - 1) / 2, "--k": i } as React.CSSProperties}
                onMouseEnter={() => { setHeld(true); setActive(i); }} onClick={() => setActive(i)}>
                <span className="gr-photo-in"><img src={src} alt="" loading="lazy" decoding="async" /></span>
              </span>
            ))}
          </div>
        )}
        <header className="gr-head reveal">
          <h2 className="gr-title">{r.title || "Gentle Reminders"}</h2>
          {r.intro && <p className="gr-intro">{r.intro}</p>}
        </header>
        <div className="gr-list">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              // the open state is a data attribute, never part of className: React rewriting className would wipe the
              // "in" class the scroll reveal adds, and the card would fade back out (RevealObserver only adds it once)
              <article key={i} ref={(el) => { cards.current[i] = el; }} className={`gr-item reveal d${Math.min(i, 3) + 1}`} data-open={isOpen || undefined}>
                <h3 className="gr-q-h">
                  <button type="button" className="gr-q" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}>
                    <span className="gr-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <span className="gr-item-title">{it.title || "More information"}</span>
                    <span className="gr-icon" aria-hidden />
                  </button>
                </h3>
                <div className="gr-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div className="gr-a-in">
                    {it.text && <p className="gr-item-text">{it.text}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

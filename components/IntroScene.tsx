"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import { useWedding } from "./WeddingProvider";
import { weddingParts } from "@/lib/date";
import type { PhotoSlot } from "@/lib/wedding";
import Monogram from "./Monogram";

// Opening: an elegant "Save the Date" loader (the photo fades up from darkness, countdown, month/day/year photo cards, progress bar)
// that hands over to a "You are INVITED!" screen with a few drifting specks and an "Open Invitation" button.
// closed (loader → invite screen) → leaving (button tapped, scene dissolves into the hero) → open
export type Stage = "closed" | "leaving" | "open";

// Timeline at the reference length (10.4s; the loader itself never plays shorter than MIN_S), in ms from navigation start; the dashboard's loader length scales it
// (and the CSS delays in globals.css through --k). Each date card arrives on its own: MONTH, then DAY, then YEAR.
const BASE = { cards: 4000, cardGap: 950, bar: 1000, load: 10400 } as const;
export const MIN_S = 12, MAX_S = 20; // loader length limits in seconds (the dashboard slider uses the same)
const timeline = (seconds: unknown) => {
  const load = Math.min(MAX_S, Math.max(MIN_S, Number(seconds) || MIN_S)) * 1000;
  const k = load / BASE.load;
  return { k, load, cards: BASE.cards * k, cardGap: BASE.cardGap * k, bar: BASE.bar * k };
};
const CALM_MS = 1800; // loader length with reduced motion
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); // = cubic-bezier(.65,0,.35,1)

/** Progress counter: from → to between `at` and `at + dur` ms after navigation start (so it stays in step with the CSS). */
function useCount(to: number, from: number, at: number, dur: number, ease: (k: number) => number) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (calm()) { setV(to); return; }
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - at) / dur));
      setV(Math.round(from + (to - from) * ease(k)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, from, at, dur, ease]);
  return v;
}

/** Full-bleed photo: portrait crop on phones, landscape on computers. */
function Bg({ slot }: { slot?: PhotoSlot }) {
  const m = slot?.m ?? slot?.d, d = slot?.d ?? slot?.m;
  if (!m) return null;
  return (
    <picture className="op-bg">
      {d && <source media="(min-width: 760px)" srcSet={d} />}
      <img src={m} alt="" decoding="async" />
    </picture>
  );
}

const letters = (text: string, base = 0) =>
  [...text].map((ch, i) => <span key={i} aria-hidden className={ch === "&" ? "op-amp" : undefined} style={{ "--i": base + i } as CSSProperties}>{ch === " " ? " " : ch}</span>);

export default function IntroScene({ stage, guest, onOpen }: { stage: Stage; guest?: string; onOpen: () => void }) {
  // the script fonts must be there before the handwriting starts
  preload("/fonts/brittany-signature.ttf", { as: "font", type: "font/ttf", crossOrigin: "anonymous" });
  preload("/fonts/beautiful-malera.ttf", { as: "font", type: "font/ttf", crossOrigin: "anonymous" });
  preload("/fonts/Cinzel-Variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  const w = useWedding();
  const o = w.opening;
  const s = w.photos.slots;
  const loaderBg = s.loader?.m || s.loader?.d ? s.loader : s.hero;
  const inviteBg = s.invite?.m || s.invite?.d ? s.invite : s.savedate;
  const T = timeline(o.loaderSeconds);
  // the photos are fetched up front, so each date card arrives with its picture (never an empty frame)
  for (const p of [loaderBg?.m ?? loaderBg?.d, s.envLeft?.m ?? s.envLeft?.d, s.envCenter?.m ?? s.envCenter?.d, s.envRight?.m ?? s.envRight?.d, inviteBg?.m ?? inviteBg?.d])
    if (p) preload(p, { as: "image", fetchPriority: "high" });
  const { year, month, day } = weddingParts(w);
  const mon = new Date(Date.UTC(year, month, 1)).toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();

  const [days, setDays] = useState<number | null>(null);
  const [isToday, setIsToday] = useState(false);
  const [phase, setPhase] = useState<"load" | "invite">("load");
  const [loaderGone, setLoaderGone] = useState(false);

  useEffect(() => {
    // whole days left, dropping the leftover hours (49 days 12 hours → 49)
    setDays(Math.max(0, Math.floor((new Date(w.dateISO).getTime() - Date.now()) / 86400000)));
    const now = new Date();
    setIsToday(now.getFullYear() === year && now.getMonth() === month && now.getDate() === day);
    // the loader's CSS animations start at first paint, so time it from there (not from hydration): the guest
    // always sees the full loader length (never under MIN_S seconds) however long the page took to appear
    const painted = performance.getEntriesByType("paint")[0]?.startTime ?? 0;
    const wait = calm() ? CALM_MS : Math.max(1200, painted + T.load - performance.now());
    const t1 = setTimeout(() => setPhase("invite"), wait);
    const t2 = setTimeout(() => setLoaderGone(true), wait + 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [w.dateISO, T.load, year, month, day]);

  const left = days ?? 0;
  const pct = useCount(100, 0, T.bar, T.load - T.bar - 600, easeInOut);
  const shown = useCount(left, 0, 3200 * T.k, 1600 * T.k, easeOut); // the day count ticks up as its line rises in

  const cards = [
    { img: s.envLeft, big: mon, small: "Month" },
    { img: s.envCenter, big: String(day), small: "Day" },
    { img: s.envRight, big: String(year), small: "Year" },
  ];
  const today = isToday;
  const names = `${w.groom} & ${w.bride}`;

  return (
    <div className={`op phase-${phase} stage-${stage}`} role="dialog" aria-modal="true" aria-label={`${names} · wedding invitation`}>
      {/* ── 1 · Save the Date loader ── */}
      {!loaderGone && (
        <section className="op-load" aria-hidden={phase !== "load"} style={{ "--load": `${T.load}ms`, "--cards": `${T.cards}ms`, "--gap": `${T.cardGap}ms`, "--k": T.k } as CSSProperties}>
          <Bg slot={loaderBg} />
          <div className="op-shade" />
          <div className="op-load-in">
            {o.loaderTitle && <p className="op-std">{o.loaderTitle}</p>}
            {o.countdown !== false && <p className="op-days">
              {days === null ? "\u00a0" /* known only in the browser (today's date) */
                : today ? (o.todayText || "Today is the day")
                : <><b>{shown}</b> more {left === 1 ? "day" : "days"} {o.countText || "to go"}</>}
            </p>}
            <div className="op-cards">
              {cards.map((c, i) => (
                <figure key={c.small} className="op-card" style={{ "--i": i } as CSSProperties}>
                  {(c.img?.m ?? c.img?.d) && <img src={c.img?.m ?? c.img?.d} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />}
                  <figcaption><b>{c.big}</b><small>{c.small}</small></figcaption>
                </figure>
              ))}
            </div>
            {o.loaderReady && <p className="op-ready">{o.loaderReady}</p>}
            <p className="op-names" aria-label={names}>{letters(names)}</p>
            <div className="op-craft">
              {o.loaderCraft && <span>{o.loaderCraft}</span>}
              <i className="op-bar"><i /></i>
              {o.loaderPercent !== false && <small className="op-pct">{pct}%</small>}
            </div>
          </div>
        </section>
      )}

      {/* ── 2 · You are invited ── */}
      <section className="op-inv" aria-hidden={phase !== "invite"}>
        <Bg slot={inviteBg} />
        <div className="op-shade op-shade-inv" />
        {phase === "invite" && o.dust !== false && <Sparkles />}
        <div className="op-inv-in">
          <div className="op-mono"><Monogram /></div>
          {guest && <p className="op-dear">Dear {guest},</p>}
          <h1 className="op-title">
            {o.youAre && <span className="op-you">{o.youAre}</span>}
            <span className="op-invited" aria-label={o.invitedWord || "Invited!"}>{letters((o.invitedWord || "Invited!").toUpperCase())}</span>
          </h1>
          <button type="button" className="op-btn" onClick={onOpen} disabled={phase !== "invite" || stage !== "closed"}>
            <span>{o.openButton || "Open Invitation"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

// ── Dust (canvas): a few faint, warm specks drifting slowly down and gently twinkling. Deliberately minimal.
type Speck = { x: number; y: number; vx: number; vy: number; r: number; ph: number; sp: number; a: number };

function Sparkles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx || calm()) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    window.addEventListener("resize", size);

    // one soft glow sprite, drawn once and scaled (cheaper than shadowBlur)
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const g = sprite.getContext("2d")!;
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(255,250,240,1)");
    gr.addColorStop(0.35, "rgba(250,238,220,.4)");
    gr.addColorStop(1, "rgba(250,238,220,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 32);

    const R = Math.random;
    const mk = (top = false): Speck => ({
      x: R() * W, y: top ? -8 : R() * H, vx: (R() - 0.5) * 0.15, vy: 0.12 + R() * 0.3,
      r: 0.6 + R() * 1.2, ph: R() * 6.28, sp: 0.01 + R() * 0.025, a: 0.2 + R() * 0.3,
    });
    const specks = Array.from({ length: W < 700 ? 22 : 36 }, () => mk());

    let raf = 0;
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of specks) {
        p.ph += p.sp;
        p.x += p.vx + Math.sin(p.ph * 0.5) * 0.1;
        p.y += p.vy;
        if (p.y > H + 8 || p.x < -8 || p.x > W + 8) Object.assign(p, mk(true));
        const d = p.r * 6;
        ctx.globalAlpha = p.a * (0.5 + 0.5 * Math.abs(Math.sin(p.ph)));
        ctx.drawImage(sprite, p.x - d / 2, p.y - d / 2, d, d);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);

  return <canvas ref={ref} className="op-spark" aria-hidden />;
}

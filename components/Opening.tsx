"use client";
import { useEffect, useRef, useState } from "react";
import { findInvite } from "@/lib/wedding";
import { weekdayOf } from "@/lib/date";
import { useHiddenSections, useWedding } from "./WeddingProvider";
import Monogram from "./Monogram";
import IntroScene, { type Stage } from "./IntroScene";
import { menuSections } from "@/lib/sections";


export default function Opening() {
  const wedding = useWedding();
  const weekday = weekdayOf(wedding);
  // menu follows the dashboard's section order and skips hidden sections
  const hidden = useHiddenSections();
  const sections: [string, string][] = [["Home", "home"], ...menuSections(wedding.layout?.order, hidden).map((s) => [s.menu, s.anchor] as [string, string])];
  const rsvpOn = !hidden.includes("rsvp");
  const [stage, setStage] = useState<Stage>("closed");
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [guest, setGuest] = useState<string>();
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setGuest(findInvite(wedding, q.get("to"))?.nickname);
    // the dashboard's "View" buttons (?view=1#section) and the Snap & Share upload QR (?upload=1):
    // skip the opening and go straight to that section
    if (q.has("view") || q.has("upload")) {
      setStage("open");
      const id = q.has("upload") ? "snap-share" : decodeURIComponent(window.location.hash.slice(1));
      if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80); // after the page unlocks
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", stage !== "open" || menu);
  }, [stage, menu]);

  // while the opening is up the screen stays put on phones: the page is pinned (html.intro-open) and drags are ignored
  // (iOS Safari still pans a page with overflow: hidden, so touchmove is cancelled too; taps are unaffected)
  useEffect(() => {
    if (stage === "open") return;
    const html = document.documentElement;
    html.classList.add("intro-open");
    const stop = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); };
    document.addEventListener("touchmove", stop, { passive: false });
    return () => { html.classList.remove("intro-open"); document.removeEventListener("touchmove", stop); };
  }, [stage]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // the Save the Date video asks the song to pause while it plays
  useEffect(() => {
    const pause = () => { userPaused.current = true; audio.current?.pause(); };
    window.addEventListener("wedding:pause-music", pause);
    return () => window.removeEventListener("wedding:pause-music", pause);
  }, []);

  // the wedding playlist "holds" the song while one of its tracks plays and "releases" it when paused or stopped:
  // the song fades out, then fades back in where it left off (only if it was playing before the hold)
  useEffect(() => {
    let wasPlaying = false, fade: ReturnType<typeof setInterval> | undefined;
    const ramp = (a: HTMLAudioElement, to: number, done?: () => void) => {
      clearInterval(fade);
      fade = setInterval(() => {
        const v = a.volume + (to > a.volume ? 0.05 : -0.05);
        if ((to > a.volume && v >= to) || (to <= a.volume && v <= to)) { a.volume = Math.max(0, Math.min(1, to)); clearInterval(fade); done?.(); }
        else a.volume = Math.max(0, Math.min(1, v));
      }, 40);
    };
    const hold = () => {
      const a = audio.current;
      if (!a || held.current) return;
      held.current = true;
      wasPlaying = !a.paused;
      if (wasPlaying) ramp(a, 0, () => a.pause());
    };
    const release = () => {
      const a = audio.current;
      if (!a || !held.current) return;
      held.current = false;
      if (!wasPlaying || userPaused.current) return;
      a.volume = 0;
      a.play().then(() => ramp(a, 0.7)).catch(() => { a.volume = 0.7; });
    };
    window.addEventListener("wedding:music-hold", hold);
    window.addEventListener("wedding:music-release", release);
    return () => { clearInterval(fade); window.removeEventListener("wedding:music-hold", hold); window.removeEventListener("wedding:music-release", release); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (ms: number, next: Stage) => timers.current.push(setTimeout(() => setStage(next), ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // "Open Invitation": make sure the song is playing, then the scene dissolves into the hero
  const open = () => {
    if (stage !== "closed") return;
    window.scrollTo({ top: 0 });
    startMusic();
    setStage("leaving");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the hero starts its entrance while the scene is still fading over it (see Hero.tsx)
    timers.current.push(setTimeout(() => window.dispatchEvent(new Event("wedding:reveal")), calm ? 100 : 1000));
    later(calm ? 400 : 1900, "open");
  };

  // The song tries to start as soon as the page loads. Most browsers block sound until the visitor touches the page;
  // then the first tap, click or key press anywhere starts it. It loops for as long as the page is open.
  const userPaused = useRef(false);
  const held = useRef(false); // the wedding playlist is playing one of its own songs
  const startMusic = () => {
    const a = audio.current;
    if (!a || !a.paused || userPaused.current || held.current) return;
    a.volume = 0.7;
    a.play().catch(() => {}); // blocked: the listeners below try again
  };
  useEffect(() => {
    const a = audio.current;
    const q = new URLSearchParams(window.location.search);
    if (!a || q.has("view") || q.has("upload")) return; // these links skip the opening and stay silent
    // touchend / click / keydown are the events phones and computers accept as permission to play sound
    const events = ["touchend", "click", "keydown"] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, startMusic, true));
    events.forEach((e) => window.addEventListener(e, startMusic, true));
    a.addEventListener("playing", stop, { once: true });
    startMusic();
    return () => { stop(); a.removeEventListener("playing", stop); };
  }, []);


  return (
    <>
      {/* ── Opening scene ── */}
      {stage !== "open" && <IntroScene stage={stage} guest={guest} onOpen={open} />}


      {/* ── Nav ── */}
      <header className={`nav ${solid ? "solid" : ""} ${menu ? "menu-open" : ""}`}>
        <a href="#home" className="brand" onClick={() => setMenu(false)}><Monogram /></a>
        <div className="nav-right">
          {rsvpOn && <a href="#rsvp" className="nav-rsvp" onClick={() => setMenu(false)}>RSVP</a>}
          <button className={`burger ${menu ? "open" : ""}`} onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <nav className={`menu ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="menu-photo">
          <img src={wedding.photos.slots.hero.d ?? wedding.photos.slots.hero.m} alt="" />
          <div className="menu-photo-cap">
            <Monogram />
            <span>{wedding.dateLabel}</span>
          </div>
        </div>
        <div className="menu-panel">
          <p className="menu-eyebrow">The Wedding of {wedding.groom} &amp; {wedding.bride}</p>
          <ol>
            {sections.map(([label, id], i) => (
              <li key={id} style={{ transitionDelay: menu ? `${0.15 + i * 0.05}s` : "0s" }}>
                <a href={`#${id}`} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
                  <span className="mn-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mn-label">{label}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="menu-foot">
            <span>{wedding.ceremony.name}</span>
            <span>{weekday}, {wedding.dateLabel} · {wedding.ceremony.time}</span>
          </div>
        </div>
      </nav>

      {/* ── Background music (only if configured) ── */}
      {wedding.music && (
        <>
          {/* no on-screen control: the song plays and loops in the background */}
          <audio ref={audio} src={wedding.music} loop preload="auto" playsInline />
        </>
      )}
    </>
  );
}

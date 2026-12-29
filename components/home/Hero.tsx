"use client";
// Home hero as a slider, after the old amsa.com.ng landing page and Syntegon's clean stage:
// a rounded, inset stage with full-bleed media, one headline per slide and labelled tabs with
// progress bars. Autoplays, pauses on hover/focus, off-screen and in hidden tabs; swipe on touch;
// arrow keys; no autoplay and no movement with reduced motion.
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { IMG, OEM } from "@/lib/content";
import { Btn } from "../ui";
import { PLAY_EVENT } from "../YouTubeFacade";
import Machine3D from "../Machine3D";

const SECONDS = 7;
const HEX_SMALL = "polygon(50% 38%, 56% 41.5%, 56% 58.5%, 50% 62%, 44% 58.5%, 44% 41.5%)";
const HEX_FULL = "polygon(50% -60%, 160% 0%, 160% 100%, 50% 160%, -60% 100%, -60% 0%)";

type Media =
  | { kind: "video"; src: string; small: string; poster: string }
  | { kind: "img"; src: string; srcSet?: string; alt: string; credit?: string; position?: string }
  | { kind: "three"; credit: string };
type Action = { label: string; href?: string; play?: string; variant?: "light" | "ghost" };
type Slide = { id: string; tab: string; eyebrow: string; lines: string[]; accent: string; lead: string; media: Media; actions: Action[] };

const SLIDES: Slide[] = [
  {
    id: "machine",
    tab: "Inside the machine · 3D",
    eyebrow: "Interactive 3D · Horizontal flow wrapping",
    lines: ["Every station,", "explained."],
    accent: "explained.",
    lead: "Take a flow wrapper apart in 3D: see a bare bar become a sealed pack, and how our engineers keep each station running.",
    media: { kind: "three", credit: "Illustrative 3D model" },
    actions: [
      { label: "Explore in 3D", href: "#inside-the-machine", variant: "light" },
      { label: "Food packaging lines", href: "/solutions/food-packaging/", variant: "ghost" },
    ],
  },
  {
    id: "solutions",
    tab: "Processing & packaging",
    eyebrow: "Processing & packaging solutions · West & Central Africa",
    lines: ["Processing &", "packaging solutions."],
    accent: "solutions.",
    lead: "Syntegon and twenty more global machine builders, brought to the region's food and pharmaceutical manufacturers and kept running by our own engineers.",
    media: { kind: "video", src: "/media/amsa-slider-line.mp4", small: "/media/amsa-slider-line-720.mp4", poster: "/media/amsa-slider-line-poster.webp" },
    actions: [
      { label: "Explore solutions", href: "/solutions/", variant: "light" },
      { label: "Talk to an engineer", href: "/contact/", variant: "ghost" },
    ],
  },
  {
    id: "aftersales",
    tab: "Aftersales support",
    eyebrow: "Field service · Spare parts · Logistics",
    lines: ["Unmatched", "aftersales support."],
    accent: "support.",
    lead: "Original spare parts, field engineers on call in Lagos and preventive maintenance planned around your production calendar.",
    media: { kind: "img", src: OEM.technician.src, alt: OEM.technician.alt, credit: OEM.technician.credit, position: "65% 40%" },
    actions: [
      { label: "Our services", href: "/services/", variant: "light" },
      { label: "Order spare parts", href: "/contact/?topic=parts", variant: "ghost" },
    ],
  },
  {
    id: "syntegon",
    tab: "Official Syntegon partner",
    eyebrow: "Official Syntegon partner in West & Central Africa",
    lines: ["German engineering.", "African uptime."],
    accent: "uptime.",
    lead: "The heritage of Bosch packaging technology, with an engineer down the road instead of a flight away.",
    media: { kind: "img", src: IMG.ampoule.src, srcSet: `${IMG.ampoule.mobile} 900w, ${IMG.ampoule.src} 2000w`, alt: IMG.ampoule.alt, position: "60% 50%" },
    actions: [
      { label: "Meet our partners", href: "/partners/", variant: "light" },
      { label: "Original spare parts", href: "/services/#after-sales", variant: "ghost" },
    ],
  },
  {
    id: "md",
    tab: "Message from our MD",
    eyebrow: "A word from our Managing Director",
    lines: ["Hear it from", "our MD."],
    accent: "MD.",
    lead: "Shakirat Oyedepo, Managing Director of AMS Africa, on the company and the manufacturers it serves.",
    media: { kind: "img", src: "/media/md-message-poster.webp", alt: "Shakirat Oyedepo, Managing Director of AMS Africa, in the Lagos office", position: "72% 40%" },
    actions: [
      { label: "Watch the message", play: "md-message", variant: "light" },
      { label: "About AMS Africa", href: "/about/", variant: "ghost" },
    ],
  },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const hover = useRef(false);
  const visible = useRef(true);
  const reduced = useRef(false);
  const progress = useRef(0);

  const go = useCallback((n: number) => {
    progress.current = 0;
    setIdx(((n % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  // Intro: the stage opens out of the logo's hexagon, then the first headline rises.
  useEffect(() => {
    reduced.current = prefersReducedMotion();
    if (reduced.current) {
      setUserPaused(true);
      setReady(true);
      return;
    }
    const el = root.current;
    if (!el) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.inOut" } })
        .fromTo(".hs-stage", { clipPath: HEX_SMALL }, { clipPath: HEX_FULL, duration: 1.7, clearProps: "clipPath" })
        .fromTo(".hs-slide.is-active .hs-media", { scale: 1.5 }, { scale: 1, duration: 2.2, ease: "expo.out", clearProps: "transform" }, 0)
        .add(() => setReady(true), 0.9)
        .fromTo(".hs-bar", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out" }, 1.3);
      gsap.to(".hs-inner", {
        yPercent: -14, autoAlpha: 0.25, ease: "none",
        scrollTrigger: { trigger: el, start: "35% top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Pause when the hero is off-screen or the tab is hidden
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => (visible.current = e[0]?.isIntersecting ?? true), { threshold: 0.2 });
    io.observe(el);
    const vis = () => (visible.current = document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  // Autoplay clock; drives the active tab's progress bar directly (no re-render per frame)
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const running = ready && !userPaused && !hover.current && visible.current;
      if (running) progress.current += dt / SECONDS;
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${i === idx ? Math.min(progress.current, 1) : i < idx ? 1 : 0})`;
      });
      if (progress.current >= 1) {
        go(idx + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [idx, ready, userPaused, go]);

  // Only the active slide's video plays
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    videos.current.forEach((v, i) => {
      if (!v) return;
      const s = SLIDES[i].media;
      if (i === idx && !reduced.current && !saveData && s.kind === "video") {
        if (!v.src) v.src = window.innerWidth < 900 ? s.small : s.src;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [idx]);

  // Swipe on touch screens
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let x0 = 0;
    let y0 = 0;
    let t = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      t = true;
      x0 = e.clientX;
      y0 = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (!t) return;
      t = false;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.5) go(idx + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
    };
  }, [idx, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(idx + 1);
    if (e.key === "ArrowLeft") go(idx - 1);
  };

  return (
    <section
      className={`hero hs${ready ? " is-ready" : ""}`}
      ref={root}
      data-dark-hero
      data-manual
      aria-roledescription="carousel"
      aria-label="AMS Africa highlights"
      onKeyDown={onKey}
    >
      <h1 className="sr-only">AMS Africa: processing and packaging solutions and aftersales support for manufacturers in West and Central Africa</h1>
      <div
        className="hs-stage"
        ref={stage}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onFocus={() => (hover.current = true)}
        onBlur={() => (hover.current = false)}
      >
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`hs-slide${i === idx ? " is-active" : ""}`}
            aria-hidden={i !== idx}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}: ${s.tab}`}
          >
            <div className="hs-media">
              {s.media.kind === "three" ? (
                <Machine3D mode="backdrop" active={i === idx} />
              ) : s.media.kind === "video" ? (
                <video
                  ref={(v) => {
                    videos.current[i] = v;
                  }}
                  poster={s.media.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden
                />
              ) : (
                <img
                  src={s.media.src}
                  srcSet={s.media.srcSet}
                  sizes="100vw"
                  alt={s.media.alt}
                  style={{ objectPosition: s.media.position }}
                  fetchPriority={i === 0 ? "high" : undefined}
                  loading={i === 0 || i === 1 ? "eager" : "lazy"}
                />
              )}
            </div>
            {s.media.kind === "img" && s.media.credit && <span className="credit hs-credit">© {s.media.credit}</span>}
            {s.media.kind === "three" && <span className="credit hs-credit">{s.media.credit}</span>}
          </div>
        ))}
        <div className="hs-shade" aria-hidden />

        <div className="wrap hs-inner">
          <div className="hs-copies">
            {SLIDES.map((s, i) => (
              <div key={s.id} className={`hs-copy${i === idx ? " is-active" : ""}`} aria-hidden={i !== idx} inert={i !== idx}>
                <p className="eyebrow hs-eyebrow">{s.eyebrow}</p>
                <h2 className="h-xxl hs-title">
                  {s.lines.map((line, l) => (
                    <span key={l} className="hs-line">
                      {line.split(" ").map((w, j) => (
                        <Fragment key={j}>
                          <span className="wl">
                            <span
                              className={`wi${w === s.accent ? " accent" : ""}`}
                              style={{ ["--d" as string]: `${(l * 3 + j) * 0.06}s` }}
                            >
                              {w}
                            </span>
                          </span>{" "}
                        </Fragment>
                      ))}
                    </span>
                  ))}
                </h2>
                <div className="hs-row">
                  <p className="lead">{s.lead}</p>
                  <div className="hero-actions">
                    {s.actions.map((a) =>
                      a.play ? (
                        <button
                          key={a.label}
                          type="button"
                          className={`btn ${a.variant ?? ""} hs-playbtn`}
                          onClick={() => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: a.play }))}
                        >
                          <span>{a.label}</span>
                          <span className="dot" aria-hidden>
                            <i className="hs-tri" />
                          </span>
                        </button>
                      ) : (
                        <Btn key={a.label} href={a.href!} variant={a.variant}>
                          {a.label}
                        </Btn>
                      ),
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hs-bar">
          <div className="wrap hs-bar-in">
            <div className="hs-tabs" role="group" aria-label="Choose a slide" style={{ gridTemplateColumns: `repeat(${SLIDES.length}, minmax(0, 1fr))` }}>
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className="hs-tab"
                  aria-current={i === idx ? "true" : undefined}
                  aria-label={`Show slide ${i + 1}: ${s.tab}`}
                  onClick={() => go(i)}
                >
                  <span className="hs-track">
                    <span
                      className="hs-fill"
                      ref={(b) => {
                        bars.current[i] = b;
                      }}
                    />
                  </span>
                  <span className="mono hs-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hs-label">{s.tab}</span>
                </button>
              ))}
            </div>
            <div className="hs-ctrl">
              <button type="button" onClick={() => go(idx - 1)} aria-label="Previous slide">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M15 8H2M7 3 2 8l5 5" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
              <button type="button" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? "Play slideshow" : "Pause slideshow"} aria-pressed={userPaused}>
                {userPaused ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
                )}
              </button>
              <button type="button" onClick={() => go(idx + 1)} aria-label="Next slide">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

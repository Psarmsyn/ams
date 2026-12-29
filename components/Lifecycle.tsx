"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/content";
import { LIFECYCLE } from "@/lib/content";
import { getGsap, lenisRef, prefersReducedMotion } from "@/lib/motion";
import { Arrow, Split } from "./ui";

export type SlideStep = {
  n: string;
  phase: string;
  title: string;
  text: string;
  items?: string[];
  image?: Img;
  cta?: { href: string; label: string };
};

type EndCard = { eyebrow: string; title: string; text: string; href: string; label: string };

const LIFECYCLE_STEPS: SlideStep[] = LIFECYCLE.map((p) => ({ ...p }));

/**
 * A pinned horizontal slider: scroll-driven on desktop, a swipeable snap carousel on mobile.
 * Used for the equipment lifecycle on /services/ and for "how we work" on the home page.
 */
export default function Lifecycle({
  eyebrow = "The equipment lifecycle",
  title = "One partner from first run to final shift.",
  lead = "Most suppliers disappear after delivery. Our service model follows a machine through all five phases of its life, with the parts, people and know-how each one needs.",
  steps = LIFECYCLE_STEPS,
  end,
  id,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  steps?: SlideStep[];
  end?: EndCard;
  id?: string;
}) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const trig = useRef<{ start: number; end: number } | null>(null);
  const desktop = useRef(false);
  const [step, setStep] = useState(0);
  const total = steps.length + (end ? 1 : 0);

  // Desktop: pin and translate the track with the scroll.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      desktop.current = true;
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: (self) => { trig.current = { start: self.start, end: self.end }; },
          onUpdate: (self) => {
            trig.current = { start: self.start, end: self.end };
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
setStep(Math.min(total - 1, Math.floor(self.progress * total)));
          },
        },
      });
      return () => { desktop.current = false; tween.kill(); };
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [total]);

  // Mobile: follow the native swipe.
  useEffect(() => {
    const t = track.current!;
    const onScroll = () => {
      if (desktop.current) return;
      const max = t.scrollWidth - t.clientWidth;
      const p = max > 0 ? t.scrollLeft / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const cards = Array.from(t.children) as HTMLElement[];
      const mid = t.scrollLeft + t.clientWidth / 2;
      let i = 0;
      cards.forEach((c, k) => { if (c.offsetLeft <= mid) i = k; });
      setStep(Math.min(total - 1, i));
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, [total]);

  const go = (i: number) => {
    const t = track.current;
    const card = t?.children[i] as HTMLElement | undefined;
    if (!t || !card) return;
    if (desktop.current && trig.current) {
      const p = i === 0 ? 0 : i === total - 1 ? 1 : (i + 0.5) / total;
      const y = trig.current.start + p * (trig.current.end - trig.current.start) + (p >= 1 ? 2 : 1);
      if (lenisRef.current) lenisRef.current.scrollTo(y);
      else window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
      t.scrollTo({ left: card.offsetLeft - pad, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  const labels = [...steps.map((s) => ({ n: s.n, l: s.phase })), ...(end ? [{ n: "3D", l: end.eyebrow }] : [])];

  return (
    <section className="lifecycle" id={id}>
      <div ref={pin} className="lc-pin">
        <div className="wrap">
          <div className="lc-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: 22 }}>{eyebrow}</p>
              <Split text={title} className="h-l" as="h2" />
            </div>
            <div>
              <p className="muted body-l" style={{ maxWidth: "44ch" }} data-reveal>{lead}</p>
              <div className="lc-progress">
                <div className="lc-bar" aria-hidden><i ref={bar} /></div>
                <div className="lc-tabs" role="group" aria-label={`${eyebrow}: jump to a step`}>
                  {labels.map((s, i) => (
                    <button
                      key={s.n}
                      type="button"
                      className={`lc-tab${i === step ? " is-active" : ""}${i < step ? " is-done" : ""}`}
                      onClick={() => go(i)}
                      aria-label={`${s.n}: ${s.l}`}
                      aria-current={i === step ? "step" : undefined}
                    >
                      <span className="mono">{s.n}</span>
                      <span className="lc-tl">{s.l}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={track} className="lc-track">
          {steps.map((p, i) => (
            <article className={`lc-card${p.image ? " has-img" : ""}${i === step ? " is-active" : ""}`} key={p.n}>
              {p.image ? (
                <div className="lc-media">
                  <img src={p.image.src} alt={p.image.alt} loading="lazy" decoding="async" />
                  <span className="n" aria-hidden>{p.n}</span>
                </div>
              ) : (
                <div><span className="n" aria-hidden>{p.n}</span></div>
              )}
              <div className="lc-body">
                <span className="mono phase">{p.image ? "Step" : "Phase"} {p.n} · {p.phase}</span>
                <h3 className="h-m">{p.title}</h3>
                <p>{p.text}</p>
                {p.items && <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>}
                {p.cta && (
                  <Link className="link lc-link" href={p.cta.href}>
                    {p.cta.label} <Arrow />
                  </Link>
                )}
              </div>
            </article>
          ))}
          {end && (
            <Link href={end.href} className={`lc-card lc-end${step === total - 1 ? " is-active" : ""}`}>
              <div className="lc-end-art" aria-hidden>
                <svg viewBox="0 0 120 120">
                  <polygon points="60,6 107,33 107,87 60,114 13,87 13,33" />
                  <polygon points="60,30 86,45 86,75 60,90 34,75 34,45" />
                  <path d="M60 30V60M60 60L86 75M60 60L34 75" />
                </svg>
              </div>
              <div className="lc-body">
                <span className="mono phase">{end.eyebrow}</span>
                <h3 className="h-m">{end.title}</h3>
                <p>{end.text}</p>
                <span className="btn lc-end-btn">{end.label} <Arrow /></span>
              </div>
            </Link>
          )}
        </div>

      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { LIFECYCLE } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { Split } from "./ui";

/** AMS Africa's equipment lifecycle, as a pinned horizontal scroll on desktop and a stack on mobile. */
export default function Lifecycle({ title = "One partner from first run to final shift." }: { title?: string }) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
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
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            setStep(Math.min(LIFECYCLE.length - 1, Math.floor(self.progress * LIFECYCLE.length)));
          },
        },
      });
      return () => tween.kill();
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  return (
    <section className="lifecycle">
      <div ref={pin} style={{ paddingTop: "clamp(88px, 10vw, 140px)", paddingBottom: "clamp(56px, 6vw, 96px)", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 48 }}>
        <div className="wrap">
          <div className="lc-head">
            <div>
              <p className="eyebrow" style={{ marginBottom: 22 }}>The equipment lifecycle</p>
              <Split text={title} className="h-l" as="h2" />
            </div>
            <div>
              <p className="muted body-l" style={{ maxWidth: "44ch" }} data-reveal>
                Most suppliers disappear after delivery. Our service model follows a machine through all five phases of its
                life, with the parts, people and know-how each one needs.
              </p>
              <div className="lc-progress" style={{ marginTop: 28 }} aria-hidden>
                <span className="mono" style={{ color: "var(--cyan)" }}>{LIFECYCLE[step].n}</span>
                <div className="lc-bar"><i ref={bar} /></div>
                <div className="lc-steps">
                  {LIFECYCLE.map((_, i) => <span key={i} className={i <= step ? "on" : ""} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div ref={track} className="lc-track">
          {LIFECYCLE.map((p) => (
            <article className="lc-card" key={p.n}>
              <div>
                <span className="n" aria-hidden>{p.n}</span>
              </div>
              <div>
                <span className="mono phase">Phase {p.n} · {p.phase}</span>
                <h3 className="h-m">{p.title}</h3>
                <p>{p.text}</p>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

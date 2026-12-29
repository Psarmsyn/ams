"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SOLUTIONS } from "@/lib/content";
import { Arrow } from "../ui";
import { getGsap, isFinePointer, prefersReducedMotion } from "@/lib/motion";

/** Big-type index of the seven solution areas. On desktop a hexagon-cropped preview follows the cursor. */
export default function SolutionIndex() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = preview.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: MouseEvent) => { xTo(e.clientX); yTo(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="index-list" onMouseLeave={() => setActive(null)}>
      {SOLUTIONS.map((s, i) => (
        <Link key={s.slug} href={`/solutions/${s.slug}/`} className="index-row" onMouseEnter={() => setActive(i)} data-reveal>
          <span className="mono">{s.index}</span>
          <span className="title">{s.title}</span>
          <span className="desc">{s.short}</span>
          <span className="circle-arrow" aria-hidden><Arrow /></span>
        </Link>
      ))}
      <div ref={preview} className={`cursor-preview${active !== null ? " on" : ""}`} aria-hidden>
        {SOLUTIONS.map((s, i) => (
          <img key={s.slug} src={s.image.mobile ?? s.image.src} alt="" className={active === i ? "on" : ""} loading="lazy" />
        ))}
      </div>
    </div>
  );
}

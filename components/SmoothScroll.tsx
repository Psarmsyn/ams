"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { getGsap, lenisRef, prefersReducedMotion } from "@/lib/motion";

// Lenis smooth scrolling synced with GSAP ScrollTrigger.
// Disabled for reduced motion and touch-first devices (native scrolling is better there).
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { gsap, ScrollTrigger } = getGsap();
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: 0 } });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("lenis-on");
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis-on");
    };
  }, []);
  return null;
}

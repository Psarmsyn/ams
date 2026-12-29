"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Lenis instance shared by SmoothScroll and buttons that scroll to anchors. */
type LenisLike = { scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void; stop: () => void; start: () => void };
export const lenisRef: { current: LenisLike | null } = { current: null };

export function scrollToTarget(target: string | HTMLElement, offset = 0) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenisRef.current) lenisRef.current.scrollTo(el, { offset });
  else
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY + offset,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

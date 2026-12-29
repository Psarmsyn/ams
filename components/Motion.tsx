"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getGsap, prefersReducedMotion } from "@/lib/motion";

// Declarative scroll choreography. Components only add data attributes:
//   [data-split]     masked word reveal (see <Split/>)
//   [data-reveal]    fade + rise
//   [data-stagger]   children fade + rise in sequence
//   [data-clip]      clip-path wipe + inner scale (photos)
//   [data-parallax]  vertical drift while in view
//   [data-scrub]     words light up as the block scrolls through (manifesto)
//   [data-count]     number counts up once
// With reduced motion nothing is hidden and nothing moves.
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.add("reduced");
      return;
    }
    const { gsap, ScrollTrigger } = getGsap();
    let ctx: gsap.Context | null = null;

    const start = () => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          if (el.closest("[data-manual]")) return;
          gsap.fromTo(
            el.querySelectorAll(".wi"),
            { yPercent: 115, y: 0 },
            {
              yPercent: 0, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.045,
              delay: parseFloat(el.dataset.delay || "0"),
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.closest("[data-manual]")) return;
          gsap.fromTo(el, { autoAlpha: 0, y: 32 }, {
            autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out",
            delay: parseFloat(el.dataset.delay || "0"),
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
          gsap.fromTo(el.children, { autoAlpha: 0, y: 36 }, {
            autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          if (el.closest("[data-manual]")) return;
          const inner = el.querySelector(".photo-inner");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          tl.fromTo(el, { clipPath: "inset(14% 10% 14% 10%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
          if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const host = el.closest(".photo, .sector-card, .page-hero-media") || el.parentElement!;
          const sp = parseFloat(el.dataset.speed || "7");
          gsap.fromTo(el, { yPercent: -sp }, {
            yPercent: sp, ease: "none",
            scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
          gsap.to(el.querySelectorAll(".w"), {
            opacity: 1, ease: "none", stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const to = parseFloat(el.dataset.count || "0");
          const dec = parseInt(el.dataset.decimals || "0", 10);
          const o = { v: 0 };
          el.textContent = (0).toFixed(dec);
          gsap.to(o, {
            v: to, duration: 2.2, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => { el.textContent = o.v.toFixed(dec); },
          });
        });
      });
      ScrollTrigger.refresh();
    };

    const raf = requestAnimationFrame(start);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}

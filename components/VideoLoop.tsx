"use client";
import { useEffect, useRef, useState } from "react";

/** Muted looping background video with a visible pause control (WCAG 2.2.2).
 *  Does not autoplay for visitors who prefer reduced motion or have Save-Data on; they see the poster. */
export default function VideoLoop({
  src,
  poster,
  label,
  credit,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  credit?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    // Only play while on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && v.dataset.userPaused !== "1") v.play().then(() => setPlaying(true)).catch(() => {});
      else if (!e.isIntersecting) { v.pause(); setPlaying(false); }
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    if (v.paused) { v.dataset.userPaused = "0"; v.play().then(() => setPlaying(true)).catch(() => {}); }
    else { v.dataset.userPaused = "1"; v.pause(); setPlaying(false); }
  };

  return (
    <div className={`video-loop ${className ?? ""}`}>
      <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
      <button className="video-toggle mono" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        <span aria-hidden>{playing ? "❚❚" : "▶"}</span> {playing ? "Pause" : "Play"}
      </button>
      {credit && <span className="credit">© {credit}</span>}
    </div>
  );
}

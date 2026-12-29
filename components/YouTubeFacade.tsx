"use client";
// YouTube player that loads nothing from YouTube until the visitor presses play: a local poster
// and a play button stand in, then a privacy-enhanced (youtube-nocookie) iframe replaces them.
// Other components can start it with window.dispatchEvent(new CustomEvent("amsa:play", { detail: id })).
import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "@/lib/motion";

export const PLAY_EVENT = "amsa:play";

export default function YouTubeFacade({
  id,
  videoId,
  poster,
  title,
  label = "Play the message",
}: {
  id: string;
  videoId: string;
  poster: string;
  title: string;
  label?: string;
}) {
  const [on, setOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id || !root.current) return;
      const h = root.current.getBoundingClientRect().height;
      // Centre the player in the viewport, clear of the fixed header
      scrollToTarget(root.current, -Math.max(100, (window.innerHeight - h) / 2));
      window.setTimeout(() => setOn(true), 700);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [id]);

  const src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <div className={`fvideo yt${on ? " is-playing" : ""}`} ref={root} id={id}>
      {on ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          <img src={poster} alt="" loading="lazy" />
          <button type="button" className="fvideo-play" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
            <span className="fvideo-btn" aria-hidden>
              <i />
            </span>
            <span className="fvideo-meta">
              <b>{label}</b>
              <span className="mono">YouTube · sound on</span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}

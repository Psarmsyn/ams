"use client";
// Click-to-play feature video (with sound), for the Managing Director's message on the home page.
// Nothing downloads but the poster until the visitor presses play.
import { useRef, useState } from "react";

export default function FeatureVideo({
  src,
  poster,
  title,
  duration,
}: {
  src: string;
  poster: string;
  title: string;
  duration?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    // Wait a frame so the <video> has its src before calling play()
    requestAnimationFrame(() => {
      const v = ref.current;
      if (!v) return;
      v.play().catch(() => {});
      v.focus();
    });
  };

  return (
    <div className={`fvideo${started ? " is-playing" : ""}`}>
      <video
        ref={ref}
        src={started ? src : undefined}
        poster={poster}
        controls={started}
        playsInline
        preload="none"
        aria-label={title}
      />
      {!started && (
        <button type="button" className="fvideo-play" onClick={play} aria-label={`Play video: ${title}`}>
          <span className="fvideo-btn" aria-hidden>
            <i />
          </span>
          <span className="fvideo-meta">
            <b>Play the film</b>
            {duration && <span className="mono">{duration} · sound on</span>}
          </span>
        </button>
      )}
    </div>
  );
}

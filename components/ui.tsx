import Link from "next/link";
import type { Img } from "@/lib/content";

/** The AMS Africa mark: hexagon with the wrench-jaw "M", redrawn as a vector from the logo. */
export const MARK_PATH =
  "M41.4 95.9 L7.4 76.3 V27.9 Q7.4 27.6 7.7 27.4 L49.6 4.1 Q50 3.9 50.4 4.1 L92.3 27.4 Q92.6 27.6 92.6 27.9 V76.3 L58.6 95.9 M41.4 95.9 V77.1 L21 65.4 V34.6 H26.6 L40.6 57 H59.4 L73.4 34.6 H79 V65.4 L58.6 77.1 V95.9";

/** AMS Africa mark: hexagon with the wrench-shaped M, redrawn from the original logo artwork. */
export function HexMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="3.4 0 93.2 100" fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={MARK_PATH} stroke="currentColor" strokeWidth="7.7" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** Hexagon outline used as decoration. */
export function Hex({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 112" fill="none" aria-hidden>
      <path d="M50 2 L97 28 V84 L50 110 L3 84 V28 Z" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ArrowUR({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Masked word-by-word reveal. Text stays real text for screen readers and SEO. */
export function Split({
  text,
  as: Tag = "h2",
  className,
  delay,
  accent,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  accent?: string[];
}) {
  const words = text.split(" ");
  return (
    <Tag className={`split ${className ?? ""}`} data-split data-delay={delay}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="wl">
            <span className={`wi${accent?.includes(w.replace(/[.,]/g, "")) ? " accent" : ""}`}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

export function Btn({
  href,
  children,
  variant,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "ghost";
  external?: boolean;
}) {
  const cls = `btn${variant ? " " + variant : ""}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="dot">
        <Arrow />
      </span>
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:"))
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

/** Responsive photo. `clip` adds the wipe-in reveal; `parallax` drifts the image inside its frame. */
export function Photo({
  img,
  className,
  clip,
  parallax,
  priority,
  sizes = "(max-width: 860px) 100vw, 50vw",
  style,
}: {
  img: Img;
  className?: string;
  clip?: boolean;
  parallax?: boolean;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
}) {
  const srcSet = img.mobile ? `${img.mobile} 900w, ${img.src} 2000w` : undefined;
  const el = (
    <img
      src={img.src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={img.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      {...(parallax ? { "data-parallax": "", "data-speed": "6", style: { height: "115%", marginTop: "-7.5%" } } : {})}
    />
  );
  return (
    <div className={`photo ${className ?? ""}`} data-clip={clip ? "" : undefined} style={style}>
      <div className="photo-inner">{el}</div>
      {img.credit && img.src.includes("/oem/") && <span className="credit">© {img.credit}</span>}
    </div>
  );
}

export function LogoTile({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="logo-tile" title={name}>
      {logo ? <img src={`/logos/${logo}`} alt={name} loading="lazy" decoding="async" /> : <span className="fallback">{name}</span>}
    </div>
  );
}

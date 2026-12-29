import type { Img } from "@/lib/content";
import { Split } from "./ui";

/** Horizontal, scroll-snapping strip of OEM machine images, each credited to its manufacturer. */
export default function MachineGallery({ items, title = "Machines we supply.", intro = "A selection of the equipment behind this solution area. Scroll sideways to see more. Images courtesy of the manufacturers." }: { items: Img[]; title?: string; intro?: string }) {
  if (!items.length) return null;
  return (
    <section className="section tight gallery-sec">
      <div className="wrap">
        <div className="sec-head" style={{ marginBottom: 32 }}>
          <div>
            <p className="eyebrow">From our OEM partners</p>
            <Split text={title} className="h-l" />
          </div>
          <p className="muted body-l" data-reveal>
            {intro}
          </p>
        </div>
      </div>
      <ul className="gallery" tabIndex={0} aria-label="Machine images, scrollable">
        {items.map((m) => (
          <li key={m.src} className="g-card">
            <div className={`g-img${m.contain ? " contain" : ""}`}>
              <img src={m.src} alt={m.alt} loading="lazy" decoding="async" />
            </div>
            <div className="g-cap">
              <span>{m.alt}</span>
              {m.credit && <span className="mono">© {m.credit}</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

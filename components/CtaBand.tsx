import { SITE } from "@/lib/site";
import { Btn, Hex, Split, Arrow } from "./ui";

export default function CtaBand({
  title = "Planning a new line, or keeping an old one alive?",
  text = "Tell us the product, the output and the timeline. An AMS Africa engineer will come back with the right machine, partner and service plan.",
}: { title?: string; text?: string }) {
  return (
    <section className="cta-band section">
      <Hex className="hex-big" />
      <div className="wrap cta-grid">
        <div>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,.85)", marginBottom: 24 }}>Start a project</p>
          <Split text={title} className="h-xl" />
          <p className="lead" style={{ marginTop: 28, color: "rgba(255,255,255,.9)" }} data-reveal>{text}</p>
          <div style={{ marginTop: 36 }} data-reveal>
            <Btn href="/contact/">Request a quote</Btn>
          </div>
        </div>
        <div className="cta-contacts" data-stagger>
          {SITE.phones.slice(0, 2).map((p) => (
            <a key={p.href} href={p.href}>{p.label} <Arrow /></a>
          ))}
          <a href={`mailto:${SITE.email}`}>{SITE.email} <Arrow /></a>
          <a href={SITE.address.mapUrl} target="_blank" rel="noopener">{SITE.address.street}, {SITE.address.area} <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

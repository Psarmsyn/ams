import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Lifecycle from "@/components/Lifecycle";
import FeatureVideo from "@/components/FeatureVideo";
import CtaBand from "@/components/CtaBand";
import { SERVICES } from "@/lib/content";
import { Photo, Split, Btn } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Field service, original spare parts, logistics, modernisation and training for processing and packaging lines in West and Central Africa, from AMS Africa's Lagos-based engineers.",
};

export default function Services() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/services/", label: "Services" }]}
        eyebrow="Services"
        title="Uptime is the product."
        lead="A machine is only as good as the support behind it. Our engineers, parts and logistics are local, so your line is never waiting on a flight from Europe."
        aside={<div style={{ marginTop: 28 }}><Btn href="/contact/?topic=service">Book a service visit</Btn></div>}
      />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {SERVICES.map((s) => (
            <article className="svc" key={s.slug} id={s.slug}>
              {s.video ? (
                <div className="svc-media svc-video" data-reveal>
                  <FeatureVideo src={s.video.src} poster={s.video.poster} title={s.video.title} duration={s.video.duration} />
                  <p className="mono svc-video-cap">Olumide Omoyele · Aftersales Coordinator</p>
                </div>
              ) : (
                <Photo img={s.image} className="svc-media" clip />
              )}
              <div>
                <span className="mono" style={{ color: "var(--cyan-2)" }}>{s.n}</span>
                <Split text={s.title} className="h-l" as="h2" />
                <p className="body-l muted" style={{ marginTop: 20, maxWidth: "50ch" }} data-reveal>{s.text}</p>
                <ul data-stagger>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {s.extra && (
                  <div className="svc-extra" data-reveal>
                    <h3>{s.extra.title}</h3>
                    <ul className="checks">{s.extra.items.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Lifecycle title="Five phases. One service partner." />
      <section className="section">
        <div className="wrap two-col" style={{ alignItems: "end" }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>Service agreements</p>
            <Split text="Planned maintenance beats emergency repair." className="h-l" />
          </div>
          <div data-reveal>
            <p className="body-l muted" style={{ marginBottom: 28 }}>
              A field service agreement bundles preventive visits, maintenance kits, priority response and an agreed parts stock into one
              predictable cost, sized to your production calendar and your machines.
            </p>
            <Btn href="/contact/?topic=service">Ask about an agreement</Btn>
          </div>
        </div>
      </section>
      <CtaBand title="Line down? Parts needed?" text="Call our service desk or send the machine type and serial number. We will identify the part and give you a lead time." />
    </>
  );
}

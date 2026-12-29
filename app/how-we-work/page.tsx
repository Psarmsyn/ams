import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Journey3D from "@/components/Journey3D";
import CtaBand from "@/components/CtaBand";
import { JOURNEY } from "@/lib/content";
import { Arrow, Btn, Photo, Split } from "@/components/ui";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "How AMS Africa works with manufacturers, in an interactive 3D journey: from your first enquiry and expert machine advice to delivery, installation, start-up and aftersales.",
};

export default function HowWeWork() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/how-we-work/", label: "How we work" }]}
        eyebrow="How we work"
        title="One partner, start to finish."
        lead="Scroll through the journey in 3D: how we take a production plan from a first call to a running line, and stay for the life of the machine."
        aside={
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn href="/contact/">Start an enquiry</Btn>
            <a className="link" href="#steps" style={{ alignSelf: "center" }}>
              Skip to the steps <Arrow />
            </a>
          </div>
        }
      />

      <Journey3D />

      <section className="section" id="steps">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Step by step</p>
              <Split text="What happens at each stage." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal style={{ maxWidth: "42ch" }}>
              The same five steps, in detail: what we need from you, and what you get from us.
            </p>
          </div>
          <ol className="hw-list">
            {JOURNEY.map((s) => (
              <li className="hw-row" key={s.n}>
                <Photo img={s.image} className="hw-media" clip sizes="(max-width: 860px) 100vw, 30vw" />
                <div>
                  <span className="mono" style={{ color: "var(--cyan-2)" }}>
                    {s.n} / 05 · {s.label}
                  </span>
                  <h3 className="h-m" style={{ margin: "10px 0 12px" }}>{s.title}</h3>
                  <p className="muted" style={{ maxWidth: "52ch" }}>{s.text}</p>
                  <ul className="hw-tags">
                    {s.items.map((it) => <li key={it} className="tag">{it}</li>)}
                  </ul>
                  <Link className="link" href={s.cta.href} style={{ marginTop: 18, display: "inline-flex" }}>
                    {s.cta.label} <Arrow />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
          <p className="mono muted" style={{ marginTop: 28, fontSize: 12 }}>
            The 3D scenes are illustrative and do not show a specific machine or site.
          </p>
        </div>
      </section>

      <CtaBand title="Ready for step one?" />
    </>
  );
}

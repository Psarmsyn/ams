import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { SOLUTIONS } from "@/lib/content";
import { Arrow, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Processing and packaging solutions for pharmaceutical and food manufacturers in West and Central Africa: sterile fill-finish, oral solid dosage, confectionery, flow wrapping, bagging, palletising and plant utilities.",
};

const GROUPS = ["Pharma", "Food", "Across industries"] as const;

export default function Solutions() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/solutions/", label: "Solutions" }]}
        eyebrow="Solutions"
        title="From raw material to loaded truck."
        lead="Seven solution areas, each backed by OEMs that lead their field and an AMS Africa team that installs, trains and services on site."
      />
      {GROUPS.map((g) => (
        <section className="section tight" key={g} style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="mono muted" style={{ marginBottom: 20, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
              {g === "Across industries" ? "Across industries" : `${g} industry`}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 16 }}>
              {SOLUTIONS.filter((s) => s.sector === g).map((s) => (
                <Link key={s.slug} href={`/solutions/${s.slug}/`} className="sol-card" data-reveal>
                  <Photo img={s.image} style={{ aspectRatio: "16 / 11" }} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16, marginTop: 18, alignItems: "start" }}>
                    <div>
                      <span className="mono muted">{s.index}</span>
                      <h2 className="h-m" style={{ marginTop: 8 }}>{s.title}</h2>
                      <p className="muted" style={{ marginTop: 10, maxWidth: "46ch" }}>{s.short}</p>
                    </div>
                    <span className="circle-arrow" aria-hidden><Arrow /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Not sure which line you need?" text="Send us your product, target output and floor space. We will propose a configuration and the OEM best suited to it." />
    </>
  );
}

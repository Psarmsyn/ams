import type { Metadata } from "next";
import FeatureVideo from "@/components/FeatureVideo";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { MILESTONES, IMG } from "@/lib/content";
import { SITE } from "@/lib/site";
import { Photo, Split, HexMark, Btn } from "@/components/ui";
import { TEAM, portrait } from "@/lib/team";

export const metadata: Metadata = {
  title: "About",
  description:
    "All Manufacturing Solution Africa Ltd (AMS Africa) was founded in Lagos in 2019 to represent Syntegon, by a team that has served West Africa's food and pharma plants since 2014.",
};

const WHY = [
  { t: "Local engineers", d: "Factory-trained and based in Lagos, so a site visit is measured in hours, not visas and flights." },
  { t: "Original parts", d: "Genuine OEM spare parts and kits, identified from your machine's own documentation." },
  { t: "One contract", d: "Machine, import, installation and service through a single accountable partner." },
  { t: "Whole lifecycle", d: "From commissioning to relocation, with a service offer for every phase of a machine's life." },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about/", label: "About" }]}
        eyebrow="About us · Processing & packaging solutions for FMCG and pharma"
        title="Innovating manufacturing, empowering industries."
        lead={`${SITE.legalName} is a Nigerian engineering company that brings world-class processing and packaging technology to manufacturers in West and Central Africa, and keeps it running.`}
      />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Photo img={IMG.skid} clip style={{ aspectRatio: "21 / 9" }} sizes="100vw" />
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>Our story</p>
            <Split text="Born inside Bosch. Built for Africa." className="h-l" />
          </div>
          <div className="body-l muted" data-reveal>
            <p>
              Our story starts in {SITE.teamSince}, when the people who now run AMS Africa were part of Bosch Packaging Technology&apos;s
              team serving food and pharmaceutical plants across West Africa.
            </p>
            <p>
              When Bosch sold its packaging business, which became Syntegon, the team founded All Manufacturing Solution Africa Ltd in
              Lagos in {SITE.founded} to keep representing that technology in the region. Specialist OEMs followed, among them
              Hansella, Schenck Process, Statec Binder, Unipack and Carugil.
            </p>
            <p>Today we serve manufacturers in more than fifteen African markets, from multinationals to fast-growing local brands.</p>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="timeline" data-stagger>
            {MILESTONES.map((m) => (
              <div className="tl-row" key={m.y + m.t}>
                <span className="y">{m.y}</span>
                <p>{m.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">What drives us</p>
              <Split text="Mission, vision, values." className="h-l" />
            </div>
          </div>
          <div className="mvv" data-stagger>
            <div>
              <span className="mono accent">01 · Mission</span>
              <p>{SITE.mission}</p>
            </div>
            <div>
              <span className="mono accent">02 · Vision</span>
              <p>{SITE.vision}</p>
            </div>
            <div>
              <span className="mono accent">03 · Values</span>
              <p>{SITE.values.join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Why work with us</p>
              <Split text="Global technology, local accountability." className="h-l" />
            </div>
          </div>
          <div className="tech-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }} data-stagger>
            {WHY.map((w, i) => (
              <article className="tech" key={w.t}>
                <HexMark className="why-mark" />
                <div>
                  <span className="mono">0{i + 1}</span>
                  <h3 style={{ marginTop: 8 }}>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* "Our Core Strength" film from the old landing page */}
      <section className="section tight md-film">
        <div className="wrap md-grid">
          <div data-reveal>
            <FeatureVideo
              src="/media/amsa-core-strength.mp4"
              poster="/media/amsa-core-strength-poster.webp"
              title="Our core strength: AMS Africa's services, presented by Fakunde Babatunde David"
              duration="0:31"
            />
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>Our core strength · In our own words</p>
            <p className="md-quote" data-reveal>
              Processing and packaging solutions for food, pharmaceutical and non-food industries, from installation to the last
              spare part.
            </p>
            <ul className="md-list" data-stagger>
              <li>Machine installation &amp; commissioning</li>
              <li>Spare parts &amp; aftersales service</li>
              <li>Logistics</li>
            </ul>
            <div className="md-by" data-reveal>
              <div>
                <b>Fakunde Babatunde David</b>
                <span>Service &amp; Sales Engineer, AMS Africa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap two-col" style={{ alignItems: "end" }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>Our team</p>
            <Split text={`${TEAM.length} people. One standard of service.`} className="h-l" />
            <div className="about-team" aria-hidden data-reveal>
              {TEAM.slice(0, 10).map((m) => (
                <span className="avatar" key={m.id}><img src={portrait(m.id)} alt="" loading="lazy" /></span>
              ))}
            </div>
          </div>
          <div data-reveal>
            <p className="body-l" style={{ color: "var(--muted-d)", marginBottom: 28 }}>
              Led by Managing Director Shakirat Oyedepo, our field engineers, technical sales specialists and support staff work from
              Lagos across West and Central Africa.
            </p>
            <Btn href="/team/" variant="light">Meet the team</Btn>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import MachineGallery from "@/components/MachineGallery";
import { PARTNERS, SOLUTIONS, partnerBySlug } from "@/lib/content";
import { PROFILES } from "@/lib/partner-profiles";
import { Arrow, ArrowUR, Btn, LogoTile, Split } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PROFILES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  const pr = PROFILES[slug];
  if (!p || !pr) return {};
  return {
    title: `${p.name} · OEM partner`,
    description: `AMS Africa is the licensed partner of ${p.name} in West and Central Africa. ${pr.tagline}`.slice(0, 300),
  };
}

const SUPPORT = [
  { t: "Specification & supply", d: "We match the machine to your product, output and budget, then manage the order from the factory to your floor." },
  { t: "Installation & commissioning", d: "Our engineers install, start up and qualify the equipment alongside the OEM's specialists." },
  { t: "Original spare parts", d: "Genuine parts sourced through the manufacturer, with critical spares planned ahead." },
  { t: "Field service & training", d: "Preventive maintenance, breakdown support and operator training, close to your plant." },
];

export default async function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  const pr = PROFILES[slug];
  if (!p || !pr) notFound();

  const featured = PARTNERS.filter((x) => PROFILES[x.slug]);
  const i = featured.findIndex((x) => x.slug === slug);
  const next = featured[(i + 1) % featured.length];
  const solutions = SOLUTIONS.filter((s) => s.partners.includes(slug));
  const site = (p.url || pr.source).replace(/^https?:\/\/(www\.)?/, "").split("/")[0];

  return (
    <>
      <section className="page-hero dark" data-dark-hero style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden>/</span>
            <Link href="/partners/">Partners</Link><span aria-hidden>/</span>
            <span>{p.name}</span>
          </nav>
          <div className="page-hero-grid" style={{ marginBottom: "clamp(40px, 5vw, 72px)" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 24 }}>
                {p.primary ? "Principal partner" : "OEM partner"} · {pr.hq}
              </p>
              <Split as="h1" text={p.name} className="h-xl" />
            </div>
            <div data-reveal data-delay="0.3">
              <p className="lead" style={{ color: "rgba(255,255,255,.8)" }}>{pr.tagline}</p>
              <div className="pp-actions">
                <Btn href={`/contact/?topic=${slug}`} variant="light">Talk to us about {p.name}</Btn>
                <a href={p.url || pr.source} target="_blank" rel="noopener" className="link pp-site">
                  {site} <ArrowUR />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={`page-hero-media${pr.hero.contain ? " contain" : ""}`}>
          <img src={pr.hero.src} alt={pr.hero.alt} data-parallax="" data-speed="8" />
          {pr.hero.credit && <span className="credit">© {pr.hero.credit}</span>}
        </div>
      </section>

      <section className="section">
        <div className="wrap pp-about">
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>About {p.name}</p>
            <LogoTile name={p.name} logo={p.logo} />
            <div className="meta" style={{ marginTop: 20 }}>
              {p.country && <span className="tag">{p.country}</span>}
              {p.since && <span className="tag">{p.since}</span>}
              <span className="tag">{p.focus}</span>
            </div>
          </div>
          <div data-reveal>
            {pr.about.map((t) => (
              <p key={t} className="body-l pp-p">{t}</p>
            ))}
            {pr.industries && (
              <>
                <p className="mono muted" style={{ margin: "28px 0 12px" }}>Industries served</p>
                <div className="chips">{pr.industries.map((x) => <span key={x}>{x}</span>)}</div>
              </>
            )}
          </div>
        </div>
        {pr.facts.length > 0 && (
          <div className="wrap">
            <div className="pp-facts" data-stagger>
              {pr.facts.map((f) => (
                <div key={f.label} className="pp-fact">
                  <span className="pp-num">{f.value}</span>
                  <span className="pp-label">{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="section tight" style={{ background: "var(--paper-2)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Product range</p>
              <Split text={`What we supply from ${p.name}.`} className="h-l" />
            </div>
            <p className="muted body-l" data-reveal>
              Every line is specified, delivered and supported by AMS Africa, with the manufacturer behind us.
            </p>
          </div>
          <div className="tech-grid" data-stagger>
            {pr.range.map((t, k) => (
              <article className="tech" key={t.name}>
                <span className="mono">{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MachineGallery items={pr.gallery} title={`${p.name} in action.`} intro={`Machines, products and sites from ${p.name}, shown courtesy of the manufacturer.`} />

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Licensed partner in West & Central Africa</p>
              <Split text="The OEM's technology. Our engineers on site." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal>
              As {p.name}&apos;s licensed partner, AMS Africa is your local point of contact from the first enquiry to the last
              spare part.
            </p>
          </div>
          <ol className="pp-support" data-stagger>
            {SUPPORT.map((s, k) => (
              <li key={s.t}>
                <span className="mono">{String(k + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
              </li>
            ))}
          </ol>
          {solutions.length > 0 && (
            <div className="pp-sol">
              <p className="mono muted">Where {p.name} fits</p>
              <div className="pp-sol-links">
                {solutions.map((s) => (
                  <Link key={s.slug} href={`/solutions/${s.slug}/`} className="link">
                    {s.title} <Arrow />
                  </Link>
                ))}
              </div>
            </div>
          )}
          <p className="pp-source mono">
            Company details from{" "}
            <a href={pr.source} target="_blank" rel="noopener">{site}</a>
            {pr.sourceNote ? `. ${pr.sourceNote}` : "."} Images © {p.name} and used as their licensed partner.
          </p>
        </div>
      </section>

      <section className="section tight next-sec">
        <div className="wrap">
          <Link href={`/partners/${next.slug}/`} className="pp-next">
            <span className="mono muted">Next partner</span>
            <span className="h-m">{next.name}</span>
            <Arrow />
          </Link>
        </div>
      </section>

      <CtaBand title={`Planning a line with ${p.name} equipment?`} text="Tell us about your product and output. Our engineers will come back with a specification and a plan." />
    </>
  );
}

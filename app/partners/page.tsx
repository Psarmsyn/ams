import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { ClientWall } from "@/components/Logos";
import Link from "next/link";
import { FEATURED_PARTNERS, NETWORK_PARTNERS, ALL_CLIENTS } from "@/lib/content";
import { PROFILES } from "@/lib/partner-profiles";
import { LogoTile, Split, ArrowUR, Arrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Partners & clients",
  description:
    "AMS Africa represents Syntegon, Rommelag, Hansella, Coperion & Schenck Process, Statec Binder, FlexLink, Yamato, Novexx, Bosch Industrial and more, serving 50+ pharmaceutical and FMCG manufacturers.",
};

export default function Partners() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/partners/", label: "Partners" }]}
        eyebrow="Trusted industrial network"
        title="A world-class bench, fielded locally."
        lead="We choose OEM partners the way our clients choose machines: on reliability, support and total cost of ownership. Then we stand behind them on site."
      />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {FEATURED_PARTNERS.map((p) => (
            <article key={p.slug} id={p.slug} className={`p-row${p.primary ? " primary" : ""}`} data-reveal>
              <LogoTile name={p.name} logo={p.logo} />
              <div>
                {p.primary && <p className="eyebrow" style={{ marginBottom: 14 }}>Principal partner</p>}
                <h2 className="h-m" style={{ fontSize: "clamp(28px, 3vw, 48px)" }}><Link href={PROFILES[p.slug] ? `/partners/${p.slug}/` : `#${p.slug}`}>{p.name}</Link></h2>
                <div className="meta">
                  {p.country && <span className="tag">{p.country}</span>}
                  {p.since && <span className="tag">{p.since}</span>}
                  <span className="tag">{p.focus}</span>
                </div>
                <p className="muted body-l" style={{ maxWidth: "56ch" }}>{p.text}</p>
                {PROFILES[p.slug] && (
                  <Link href={`/partners/${p.slug}/`} className="link p-more">
                    {p.name} profile <Arrow />
                  </Link>
                )}
              </div>
              <div>
                <p className="mono muted" style={{ marginBottom: 12 }}>Key lines</p>
                <div className="lines">{p.lines.map((l) => <span key={l}>{l}</span>)}</div>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener" className="link" style={{ marginTop: 22 }}>
                    {p.url.replace(/^https?:\/\/(www\.)?/, "")} <ArrowUR />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section tight" style={{ background: "var(--paper-2)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Extended OEM network</p>
              <Split text="Specialists for every station on the line." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal>
              Tablet presses, inspection, confectionery, grain processing, packaging and end-of-line machinery from Europe, Türkiye and India,
              matched to the project and the budget.
            </p>
          </div>
          <ul className="logo-grid" style={{ listStyle: "none", padding: 0, margin: 0 }} data-stagger>
            {NETWORK_PARTNERS.map((p) => (
              <li key={p.slug} id={p.slug}>
                <LogoTile name={p.name} logo={p.logo} />
                <p style={{ fontSize: 14, marginTop: 10, fontWeight: 500 }}>{p.name}</p>
                <p className="mono muted" style={{ fontSize: 10.5 }}>{[p.focus, p.country].filter(Boolean).join(" · ")}</p>
                {p.blurb && <p className="muted" style={{ fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>{p.blurb}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener" className="site mono">
                    {p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "")} <ArrowUR />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Our clients · Pharma, food, beverage &amp; FMCG</p>
              <Split text={`${ALL_CLIENTS.length} manufacturers. One standard.`} className="h-l" />
            </div>
            <p className="muted body-l" data-reveal>
              From multinational food groups to Nigeria&apos;s leading pharmaceutical makers, across West and Central Africa.
            </p>
          </div>
          <ClientWall />
        </div>
      </section>
      <CtaBand title="Are you an OEM looking for a partner in Africa?" text="We represent manufacturers who want a technical, after-sales-led presence in West and Central Africa. Let's talk." />
    </>
  );
}

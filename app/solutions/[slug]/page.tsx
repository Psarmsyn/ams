import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import VideoLoop from "@/components/VideoLoop";
import MachineGallery from "@/components/MachineGallery";
import Machine3D from "@/components/Machine3D";
import { SOLUTIONS, partnerBySlug, LIFECYCLE, IMG } from "@/lib/content";
import { PROFILES } from "@/lib/partner-profiles";
import { Arrow, Photo, Split, Btn } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: `${s.short} ${s.lead}`.slice(0, 300) };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SOLUTIONS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = SOLUTIONS[i];
  const next = SOLUTIONS[(i + 1) % SOLUTIONS.length];
  const partners = s.partners.map(partnerBySlug).filter(Boolean);

  return (
    <>
      <section className="page-hero dark" data-dark-hero style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden>/</span>
            <Link href="/solutions/">Solutions</Link><span aria-hidden>/</span>
            <span>{s.sector}</span>
          </nav>
          <div className="page-hero-grid" style={{ marginBottom: "clamp(40px, 5vw, 72px)" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 24 }}>{s.index} · {s.sector}</p>
              <Split as="h1" text={s.title} className="h-xl" />
            </div>
            <div data-reveal data-delay="0.3">
              <p className="lead" style={{ color: "rgba(255,255,255,.8)" }}>{s.lead}</p>
              <div style={{ marginTop: 28 }}><Btn href={`/contact/?topic=${s.slug}`} variant="light">Discuss your project</Btn></div>
            </div>
          </div>
        </div>
        {s.video ? (
          <VideoLoop className="page-hero-media" src={s.video} poster={s.image.src} label={s.image.alt} credit={s.image.credit} />
        ) : (
          <div className="page-hero-media">
            <img src={s.image.src} srcSet={s.image.mobile ? `${s.image.mobile} 900w, ${s.image.src} 2000w` : undefined} sizes="100vw" alt={s.image.alt} data-parallax="" data-speed="8" />
            {s.image.credit && s.image.src.includes("/oem/") && <span className="credit">© {s.image.credit}</span>}
          </div>
        )}
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Technologies</p>
              <Split text="What we can put on your floor." className="h-l" />
            </div>
            <div data-reveal>
              <p className="muted body-l" style={{ marginBottom: 20 }}>Typical products</p>
              <div className="chips">{s.products.map((p) => <span key={p}>{p}</span>)}</div>
            </div>
          </div>
          <div className="tech-grid" data-stagger>
            {s.tech.map((t, k) => (
              <article className="tech" key={t.name}>
                <span className="mono">{s.index}.{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {s.slug === "food-packaging" && (
        <section className="section m3d-section" id="inside-the-machine">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Inside a flow wrapper · Interactive 3D</p>
                <Split text="Follow a bar from the infeed to a sealed pack." className="h-l" />
              </div>
              <p className="muted body-l" data-reveal style={{ maxWidth: "44ch" }}>
                Horizontal flow wrapping is the workhorse of food packaging. Turn the machine, pick a station, and see what each part
                does and how our engineers keep it running.
              </p>
            </div>
            <Machine3D />
            <p className="m3d-caption mono">
              Illustrative 3D model of a horizontal flow wrapper, the type of Syntegon packaging machine AMS Africa installs and
              services. Simplified for clarity; not a specific Syntegon model.
            </p>
          </div>
        </section>
      )}

      <MachineGallery items={s.gallery} />

      {partners.length > 0 && (
        <section className="section tight" style={{ background: "var(--paper-2)" }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">OEM partners for this area</p>
                <Split text="The builders behind the machines." className="h-l" />
              </div>
              <p className="muted body-l" data-reveal>
                We specify and supply equipment from these manufacturers, and support it locally with original spare parts and trained
                engineers.
              </p>
            </div>
            <div className="partner-cards" data-stagger>
              {partners.map((p) => (
                <div className="partner-card" key={p!.slug}>
                  <div className="logo">
                    {p!.logo ? <img src={`/logos/${p!.logo}`} alt={p!.name} /> : <span className="fallback">{p!.name}</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="mono" style={{ color: "var(--cyan-2)", marginBottom: 8 }}>{p!.focus}</p>
                    <p>{p!.text || `${p!.name}${p!.country ? ` · ${p!.country}` : ""}`}</p>
                  </div>
                  <Link href={PROFILES[p!.slug] ? `/partners/${p!.slug}/` : `/partners/#${p!.slug}`} className="link">About {p!.name} <Arrow /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap two-col" style={{ alignItems: "center" }}>
          <Photo img={IMG.fieldParts} clip style={{ aspectRatio: "4 / 5" }} />
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>After delivery</p>
            <Split text="Supported through every phase." className="h-l" />
            <ol style={{ listStyle: "none", padding: 0, margin: "36px 0", borderTop: "1px solid var(--line)" }} data-stagger>
              {LIFECYCLE.map((p) => (
                <li key={p.n} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 12, padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                  <span className="mono" style={{ color: "var(--cyan-2)" }}>{p.n}</span>
                  <span><strong style={{ fontWeight: 500 }}>{p.phase}.</strong> <span className="muted">{p.text}</span></span>
                </li>
              ))}
            </ol>
            <Link href="/services/" className="link">How our service works <Arrow /></Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Link href={`/solutions/${next.slug}/`} className="next-link">
          <div>
            <p className="mono muted" style={{ marginBottom: 16 }}>Next · {next.index}</p>
            <span className="h-xl display" style={{ display: "block" }}>{next.title}</span>
          </div>
          <span className="circle-arrow" aria-hidden><Arrow /></span>
        </Link>
      </div>

      <CtaBand />
    </>
  );
}

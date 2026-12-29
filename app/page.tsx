import Link from "next/link";
import Hero from "@/components/home/Hero";
import SolutionIndex from "@/components/home/SolutionIndex";
import Lifecycle from "@/components/Lifecycle";
import CtaBand from "@/components/CtaBand";
import { ClientMarquee, PartnerMarquee } from "@/components/Logos";
import { Btn, Split, Photo, Arrow, HexMark } from "@/components/ui";
import { IMG, OEM, JOURNEY } from "@/lib/content";
import YouTubeFacade from "@/components/YouTubeFacade";
import { TEAM, portrait } from "@/lib/team";
import { SITE } from "@/lib/site";

const MANIFESTO =
  "We don't just sell machines. We commission them on your floor, train the people who run them, stock the parts that keep them moving and stay until the line hits its numbers.";

// "What we offer" and "Our portfolio": the old amsa.com.ng home-page captions, rewritten.
const OFFER = [
  {
    href: "/services/#field-service",
    title: "Field service operations",
    text: "Engineers on call in Lagos for installation, commissioning, maintenance and repairs, with a modular preventive maintenance agreement built around your production plan.",
  },
  {
    href: "/services/#after-sales",
    title: "After sales",
    text: "A dedicated spare-parts desk for West and Central Africa: original parts sourced fast and technical issues resolved by people who know your machine.",
  },
  {
    href: "/services/#logistics",
    title: "Logistics & supply chain",
    text: "Freight, customs clearance, warehousing and regional distribution, so equipment and parts reach your gate on time.",
  },
];
// Quick finder under the hero, after Syntegon's "what are you looking for" entry points
const FINDER = [
  { href: "/solutions/pharma-liquids/", label: "Pharma solutions" },
  { href: "/solutions/food-processing/", label: "Food solutions" },
  { href: "/contact/?topic=parts", label: "Spare parts" },
  { href: "/services/#field-service", label: "Field service" },
  { href: "/partners/", label: "Our OEM partners" },
];

const PORTFOLIO = ["Spare parts", "Modernisation & retrofitting", "Assembly, installation & commissioning"];

const SECTORS = [
  {
    href: "/solutions/pharma-liquids/",
    label: "Pharma & healthcare",
    title: "Medicines made to GMP, at African scale.",
    img: OEM.pharmaOperator,
    tags: ["Sterile fill-finish", "Blow-fill-seal", "Tablets & capsules", "Pharma packaging"],
  },
  {
    href: "/solutions/food-processing/",
    label: "Food, confectionery & FMCG",
    title: "Lines behind the brands on every West African shelf.",
    img: OEM.barLine,
    tags: ["Confectionery", "Bakery & biscuits", "Flow wrapping", "Bagging & palletising"],
  },
];

export default function Home() {
  const md = TEAM.find((t) => t.role === "Managing Director");
  return (
    <>
      <Hero />

      <nav className="finder wrap" aria-label="Quick links">
        <div className="finder-in">
          <span className="mono">What are you looking for?</span>
          {FINDER.map((f) => (
            <Link key={f.href} href={f.href}>
              {f.label} <Arrow />
            </Link>
          ))}
        </div>
      </nav>

      {/* Manifesto */}
      <section className="section blueprint">
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 36 }}>Reliable technology. Unmatched expertise.</p>
          <p className="manifesto" data-scrub>
            {MANIFESTO.split(" ").map((w, i) => (
              <span key={i}>
                <span className="w">{w}</span>{" "}
              </span>
            ))}
            <HexMark className="hex-inline" />
          </p>
          <div className="two-col" style={{ marginTop: "clamp(48px, 6vw, 96px)" }}>
            <div />
            <div data-reveal>
              <p className="body-l muted">
                Our engineers came from Bosch Packaging Technology&apos;s West Africa team in {SITE.teamSince}. Since {SITE.founded}{" "}
                we have represented Syntegon, its successor, alongside specialist OEMs from Germany, Switzerland, Italy, Austria and Japan.
                One contract, one local team, the whole machine lifecycle.
              </p>
              <div style={{ marginTop: 28 }}>
                <Link href="/about/" className="link">Our story <Arrow /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Managing Director's message (YouTube, AMS Africa's own channel) */}
      <section className="section tight md-film" style={{ paddingTop: 0 }}>
        <div className="wrap md-grid">
          <div data-reveal>
            <YouTubeFacade
              id="md-message"
              videoId="W1HbCpotJbg"
              poster="/media/md-message-poster.webp"
              title="A message from Shakirat Oyedepo, Managing Director of AMS Africa"
            />
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>A word from our Managing Director</p>
            <p className="md-quote" data-reveal>
              Who we are and how we work with manufacturers, from the person who leads AMS Africa.
            </p>
            <div className="md-by" data-reveal>
              {md && <img src={portrait(md.id)} alt="" />}
              <div>
                <b>Shakirat Oyedepo</b>
                <span>Managing Director, AMS Africa</span>
              </div>
            </div>
            <div style={{ marginTop: 28 }} data-reveal>
              <Link href="/team/" className="link">Meet the team <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sectors">
            {SECTORS.map((s) => (
              <Link key={s.href} href={s.href} className="sector-card" data-reveal>
                <div className="bg">
                  <img src={s.img.mobile ?? s.img.src} srcSet={s.img.mobile ? `${s.img.mobile} 900w, ${s.img.src} 2000w` : undefined} sizes="(max-width: 860px) 100vw, 50vw" alt="" loading="lazy" data-parallax="" data-speed="5" />
                </div>
                <div className="top">
                  <span className="eyebrow" style={{ color: "rgba(255,255,255,.8)" }}>{s.label}</span>
                  <span className="circle-arrow" aria-hidden><Arrow /></span>
                </div>
                <div>
                  <h2 className="h-m" style={{ maxWidth: "16ch" }}>{s.title}</h2>
                  <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">What we offer</p>
              <Split text="High-quality machines and services, delivered with expert installation." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal style={{ maxWidth: "42ch" }}>
              Three service lines keep every machine we supply productive, from the day it lands in Lagos to the day it is retired.
            </p>
          </div>
          <div className="offer" data-stagger>
            {OFFER.map((o, i) => (
              <Link key={o.href} href={o.href}>
                <span className="mono">0{i + 1}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <span className="link">Learn more <Arrow /></span>
              </Link>
            ))}
          </div>
          <div className="portfolio" data-reveal>
            <span className="mono">Our portfolio</span>
            {PORTFOLIO.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </section>

      {/* Solutions index */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Solutions</p>
              <Split text="Seven ways into a better-running factory." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal style={{ maxWidth: "42ch" }}>
              From the first gram of granulate to the last pallet out of the gate. Every line is specified by our engineers and built
              by an OEM that leads its field.
            </p>
          </div>
          <SolutionIndex />
        </div>
      </section>

      <Lifecycle
        id="how-we-work"
        eyebrow="How we work"
        title="From first call to full production."
        lead="One partner for the whole journey: we advise on the right machine, bring it to your floor, get it producing and stay for its working life."
        steps={JOURNEY.map(({ label, ...s }) => ({ ...s, phase: label }))}
        end={{
          eyebrow: "Interactive 3D",
          title: "Watch the whole journey in 3D.",
          text: "Follow a machine from the OEM's factory to your floor and through aftersales, one step at a time.",
          href: "/how-we-work/",
          label: "Explore in 3D",
        }}
      />

      {/* Syntegon spotlight */}
      <section className="section">
        <div className="wrap spot">
          <div className="spot-media">
            <Photo img={IMG.fieldParts} clip style={{ position: "absolute", inset: 0 }} />
            <div className="spot-badge" data-reveal data-delay="0.4">
              <img src="/logos/syntegon.jpg" alt="Syntegon" />
              <p className="mono muted" style={{ marginTop: 12, fontSize: 11 }}>Official partner · West &amp; Central Africa</p>
            </div>
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: 24 }}>Our principal partner</p>
            <Split text="The heritage of Bosch packaging, with an engineer down the road." className="h-l" />
            <p className="body-l muted" style={{ marginTop: 28, maxWidth: "52ch" }} data-reveal>
              Syntegon, formerly Bosch Packaging Technology, builds processing and packaging lines for pharmaceutical, biotech and food
              manufacturers worldwide. AMS Africa was created to bring that technology, its original spare parts and its service
              standards to manufacturers in West and Central Africa.
            </p>
            <div className="spot-facts" data-stagger>
              <div><b>160+</b><span>years of Syntegon industry expertise</span></div>
              <div><b>~76k</b><span>installed systems supported worldwide</span></div>
              <div><b>20+</b><span>countries with Syntegon locations</span></div>
            </div>
            <Btn href="/partners/">Meet all our partners</Btn>
          </div>
        </div>
      </section>

      {/* Interactive 3D machine: a still and a link here; the 3D model loads on its own page */}
      <section className="section" id="inside-the-machine">
        <div className="wrap m3d-teaser">
          <Link href="/inside-the-machine/" className="m3d-teaser-media" aria-label="Open the interactive 3D flow wrapper">
            <img
              src="/media/machine3d-still-2000.webp"
              srcSet="/media/machine3d-still-900.webp 900w, /media/machine3d-still-2000.webp 2000w"
              sizes="(max-width: 860px) 100vw, 60vw"
              alt="Illustrative 3D model of a horizontal flow wrapper"
              loading="lazy"
              decoding="async"
            />
            <span className="m3d-teaser-badge mono">Interactive 3D</span>
          </Link>
          <div>
            <p className="eyebrow">Inside the machine</p>
            <Split text="See a flow wrapper work, station by station." className="h-l" />
            <p className="muted body-l" data-reveal style={{ marginTop: 20, maxWidth: "40ch" }}>
              Turn the machine, pick a station, and see how our engineers keep it running. Then watch the real Syntegon HFX.
            </p>
            <div style={{ marginTop: 28 }} data-reveal>
              <Btn href="/inside-the-machine/">Explore in 3D</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section dark blueprint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">In numbers</p>
              <Split text="Proof, measured on the factory floor." className="h-l" />
            </div>
          </div>
          <div className="stats">
            {SITE.stats.map((s) => (
              <div className="stat" key={s.label} data-reveal>
                <div className="num">
                  <span data-count={s.n} data-decimals={s.decimals ?? 0}>{s.n}</span>
                  <sup>{s.suffix}</sup>
                </div>
                <p className="label">{s.label}</p>
                <p className="note">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & clients */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Partners &amp; clients</p>
              <Split text="Built by the best. Trusted by the brands you buy." className="h-l" />
            </div>
            <div data-reveal>
              <p className="muted body-l" style={{ maxWidth: "42ch", marginBottom: 24 }}>
                Global OEMs on one side, Africa&apos;s leading pharmaceutical and FMCG producers on the other, with AMS Africa in the
                middle making the line work.
              </p>
              <Link href="/partners/" className="link">See the full network <Arrow /></Link>
            </div>
          </div>
        </div>
        <p className="mono muted wrap" style={{ marginBottom: 14 }}>OEM partners</p>
        <PartnerMarquee />
        <p className="mono muted wrap" style={{ margin: "40px auto 14px" }}>Clients</p>
        <div style={{ display: "grid", gap: 12 }}>
          <ClientMarquee half={0} reverse />
          <ClientMarquee half={1} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

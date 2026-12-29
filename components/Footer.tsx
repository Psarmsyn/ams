import Link from "next/link";
import { SITE } from "@/lib/site";
import { SOLUTIONS } from "@/lib/content";
import { HexMark } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="h-s" style={{ maxWidth: "20ch", fontFamily: "var(--font-display)", fontWeight: 500 }}>
              Processing and packaging technology for Africa&apos;s food and pharma manufacturers.
            </p>
            <address className="addr" style={{ marginTop: 28 }}>
              {SITE.address.street}
              <br />
              {SITE.address.area}, {SITE.address.city} {SITE.address.postcode}
              <br />
              {SITE.address.country}
            </address>
            <p className="mono muted" style={{ marginTop: 16, color: "var(--muted-d)" }}>{SITE.address.geo}</p>
          </div>
          <div>
            <h4>Solutions</h4>
            <ul>
              {SOLUTIONS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}/`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/services/">Services</Link></li>
              <li><Link href="/inside-the-machine/">Inside the machine · 3D</Link></li>
              <li><Link href="/partners/">Partners &amp; clients</Link></li>
              <li><Link href="/about/">About AMS Africa</Link></li>
              <li><Link href="/team/">Our team</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              <li><Link href="/contact/?topic=parts">Order spare parts</Link></li>
            </ul>
          </div>
          <div>
            <h4>Talk to us</h4>
            <ul>
              {SITE.phones.map((p) => (
                <li key={p.href}><a href={p.href}>{p.label}</a></li>
              ))}
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <h4 style={{ marginTop: 28 }}>Follow</h4>
            <ul>
              {SITE.socials.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-word" aria-hidden>
          <HexMark />
          AMS AFRICA
        </div>
        <div className="footer-bottom">
          <span>© {year} {SITE.legalName}. All rights reserved.</span>
          <span>Official representative of Syntegon in West &amp; Central Africa</span>
          <Link href="/privacy/">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}

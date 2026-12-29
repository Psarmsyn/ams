import Link from "next/link";
import { Split } from "./ui";

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  dark,
  aside,
}: {
  crumbs?: { href: string; label: string }[];
  eyebrow: string;
  title: string;
  lead?: string;
  dark?: boolean;
  aside?: React.ReactNode;
}) {
  return (
    <section className={`page-hero blueprint${dark ? " dark" : ""}`} {...(dark ? { "data-dark-hero": "" } : {})}>
      <div className="wrap">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs?.map((c) => (
            <span key={c.href} style={{ display: "contents" }}>
              <span aria-hidden>/</span>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <p className="eyebrow" style={{ marginBottom: 24 }}>{eyebrow}</p>
        <div className="page-hero-grid">
          <Split as="h1" text={title} className="h-xl" />
          <div data-reveal data-delay="0.3">
            {lead && <p className="lead muted">{lead}</p>}
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}

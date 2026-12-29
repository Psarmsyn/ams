import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE } from "@/lib/site";
import { ArrowUR } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact & request a quote",
  description: "Talk to AMS Africa's engineers in Ikeja, Lagos about new lines, spare parts, service and modernisation. Call +234 809 049 0918.",
};

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/contact/", label: "Contact" }]}
        eyebrow="Contact"
        title="Get in touch with our engineers."
        lead="Discuss your situation with our experienced engineers: a new line, an urgent part or a machine that needs a second life. The right specialist will get back to you as soon as possible."
      />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <div className="contact-info" data-stagger>
            <div>
              <h3>Call</h3>
              {SITE.phones.map((p) => <a key={p.href} href={p.href} className="big">{p.label}</a>)}
            </div>
            <div>
              <h3>Email</h3>
              <a href={`mailto:${SITE.email}`} className="big">{SITE.email}</a>
            </div>
            <div>
              <h3>Office</h3>
              <address className="big" style={{ fontStyle: "normal" }}>
                {SITE.address.street}, {SITE.address.area}
                <br />
                {SITE.address.city} {SITE.address.postcode}, {SITE.address.country}
              </address>
              <a href={SITE.address.mapUrl} target="_blank" rel="noopener" className="link" style={{ marginTop: 12 }}>
                Open in Google Maps <ArrowUR />
              </a>
            </div>
            <div>
              <h3>Hours</h3>
              <div className="hours">
                {SITE.hours.map((h) => (
                  <span key={h.d} style={{ display: "contents" }}>
                    <span>{h.d}</span>
                    <span className="muted">{h.h}</span>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3>Follow</h3>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                {SITE.socials.map((s) => <a key={s.href} className="link" href={s.href} target="_blank" rel="noopener">{s.label}</a>)}
              </div>
            </div>
          </div>
          <div data-reveal>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

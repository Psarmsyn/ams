import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy notice", description: "How AMS Africa handles personal data sent through this website." };

// Draft for the client's review. Not legal advice; have it checked against the NDPA 2023 before launch.
export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ href: "/privacy/", label: "Privacy" }]} eyebrow="Legal" title="Privacy notice" />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap prose">
          <p>
            This notice explains how {SITE.legalName} (&quot;AMS Africa&quot;, &quot;we&quot;) handles personal data collected through
            amsa.com.ng, in line with the Nigeria Data Protection Act 2023.
          </p>
          <h2>What we collect</h2>
          <p>
            When you send an enquiry we receive the details you enter: your name, company, email address, phone number, country and
            message. Our hosting provider also keeps standard server logs (IP address, browser type and pages requested) for security.
          </p>
          <h2>Why we use it</h2>
          <p>
            We use enquiry details only to answer your request, prepare quotations and provide the service you ask for. We do not sell
            your data or use it for unrelated marketing.
          </p>
          <h2>Who sees it</h2>
          <p>
            Our sales and engineering staff. Where your project involves an OEM partner, we may share the technical details needed to
            prepare an offer, with your knowledge.
          </p>
          <h2>How long we keep it</h2>
          <p>Enquiries are kept for as long as needed to handle the request and any resulting business relationship.</p>
          <h2>Cookies</h2>
          <p>This website does not use advertising or tracking cookies.</p>
          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete the personal data we hold about you by emailing{" "}
            <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

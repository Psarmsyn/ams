import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import TeamDirectory from "@/components/TeamDirectory";
import { TEAM, DEPTS, portrait } from "@/lib/team";
import { Split } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our team",
  description:
    "Meet the AMS Africa team: 20 engineers, sales specialists and support staff in Lagos serving food and pharmaceutical manufacturers across West and Central Africa.",
};

export default function Team() {
  const leaders = TEAM.filter((m) => m.dept === "leadership");
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about/", label: "About" }, { href: "/team/", label: "Team" }]}
        eyebrow="Our team"
        title="The people who keep your line running."
        lead="Seasoned professionals with more than a decade of experience delivering packaging and processing solutions to food and pharma manufacturers across West and Central Africa."
        aside={
          <div className="team-stats mono">
            <div><b>{TEAM.length}</b><span>people</span></div>
            <div><b>{DEPTS.length}</b><span>departments</span></div>
            <div><b>1</b><span>office, Lagos</span></div>
          </div>
        }
      />

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 24 }}>Executive leadership</p>
          <div className="leaders" data-stagger>
            {leaders.map((m) => (
              <article className="leader" key={m.id}>
                <span className="avatar xl"><img src={portrait(m.id)} alt={`Portrait of ${m.name}`} /></span>
                <div>
                  <h2 className="h-m">{m.name}</h2>
                  <p className="p-role" style={{ marginTop: 6 }}>{m.role}</p>
                  <p className="muted" style={{ marginTop: 16, maxWidth: "48ch" }}>{m.bio}</p>
                  <div className="chips" style={{ marginTop: 18 }}>{m.skills.map((s) => <span key={s}>{s}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "clamp(40px, 5vw, 80px)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Directory</p>
              <Split text="Engineers, specialists, partners." className="h-l" />
            </div>
            <p className="muted body-l" data-reveal>
              Field engineers, technical sales, business development and the operations team behind every delivery. Select a person to
              see their profile.
            </p>
          </div>
          <TeamDirectory />
        </div>
      </section>

      <CtaBand title="Need the right engineer on site?" text="Tell us about your machine or project and we will connect you with the specialist who knows it best." />
    </>
  );
}

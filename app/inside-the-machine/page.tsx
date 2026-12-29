import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Machine3D from "@/components/Machine3D";
import VideoLoop from "@/components/VideoLoop";
import CtaBand from "@/components/CtaBand";
import { OEM } from "@/lib/content";
import { Arrow, Btn, Split } from "@/components/ui";

export const metadata: Metadata = {
  title: "Inside the machine",
  description:
    "See a horizontal flow wrapper work, station by station, in an interactive 3D model, then watch a Syntegon HFX flow wrapper run. AMS Africa installs and services these machines in West and Central Africa.",
};

// The interactive 3D model lives on its own page so the home page stays light.
export default function InsideTheMachine() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/inside-the-machine/", label: "Inside the machine" }]}
        eyebrow="Inside the machine · Interactive 3D"
        title="See a flow wrapper work, station by station."
        lead="Seven stations turn a bare bar into a sealed pack. Turn the machine, pick a station, and see what it does and how our engineers keep it running."
        aside={
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn href="/contact/">Talk to an engineer</Btn>
            <a className="link" href="#in-motion" style={{ alignSelf: "center" }}>
              Watch the real machine <Arrow />
            </a>
          </div>
        }
      />

      <section className="section m3d-section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Machine3D />
          <p className="m3d-caption mono">
            Illustrative 3D model of a horizontal flow wrapper, the type of Syntegon packaging machine AMS Africa installs and services.
            Simplified for clarity; not a specific Syntegon model.
          </p>
        </div>
      </section>

      <section className="motion-band dark" id="in-motion" aria-label="Syntegon HFX flow wrapper in motion">
        <VideoLoop src="/media/syntegon-hfx-loop.mp4" poster={OEM.hfxPoster.src} label="Syntegon HFX horizontal flow wrapper running a paper multipack" credit="Syntegon" />
        <div className="wrap motion-copy">
          <p className="eyebrow" style={{ color: "rgba(255,255,255,.75)" }}>The real thing · Syntegon HFX flow wrapper</p>
          <Split text="Machines that move at the speed of your market." className="h-xl" />
          <div style={{ marginTop: 32 }} data-reveal>
            <Btn href="/solutions/food-packaging/" variant="light">Food packaging lines</Btn>
          </div>
        </div>
      </section>

      <CtaBand title="Want this running on your floor?" />
    </>
  );
}

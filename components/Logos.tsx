"use client";
import { useState } from "react";
import { ALL_CLIENTS, PARTNERS, type Client } from "@/lib/content";
import { LogoTile } from "./ui";

export function PartnerMarquee({ reverse }: { reverse?: boolean }) {
  const list = PARTNERS.filter((p) => p.logo);
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`} aria-label="OEM partners">
      <div className="marquee-track" style={{ ["--dur" as string]: "70s" }}>
        {[...list, ...list].map((p, i) => (
          <div key={i} aria-hidden={i >= list.length}>
            <LogoTile name={p.name} logo={p.logo} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientMarquee({ reverse, half }: { reverse?: boolean; half: 0 | 1 }) {
  const mid = Math.ceil(ALL_CLIENTS.length / 2);
  const list = half === 0 ? ALL_CLIENTS.slice(0, mid) : ALL_CLIENTS.slice(mid);
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`}>
      <div className="marquee-track" style={{ ["--dur" as string]: "90s" }}>
        {[...list, ...list].map((c, i) => (
          <div key={i} aria-hidden={i >= list.length}>
            <LogoTile name={c.name} logo={c.logo} />
          </div>
        ))}
      </div>
    </div>
  );
}

const GROUPS: { id: "all" | Client["group"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pharma", label: "Pharmaceutical & healthcare" },
  { id: "food", label: "Food, beverage & confectionery" },
  { id: "fmcg", label: "FMCG, packaging & industrial" },
];

export function ClientWall() {
  const [g, setG] = useState<(typeof GROUPS)[number]["id"]>("all");
  const list = g === "all" ? ALL_CLIENTS : ALL_CLIENTS.filter((c) => c.group === g);
  return (
    <div>
      <div className="filters" role="group" aria-label="Filter clients by industry" style={{ marginBottom: 28 }}>
        {GROUPS.map((x) => (
          <button key={x.id} aria-pressed={g === x.id} onClick={() => setG(x.id)}>
            {x.label}
            <span className="mono">{x.id === "all" ? ALL_CLIENTS.length : ALL_CLIENTS.filter((c) => c.group === x.id).length}</span>
          </button>
        ))}
      </div>
      <ul className="logo-grid" style={{ listStyle: "none", padding: 0, margin: 0 }} aria-live="polite">
        {list.map((c) => (
          <li key={c.name}><LogoTile name={c.name} logo={c.logo} /></li>
        ))}
      </ul>
    </div>
  );
}

// Builds public/api/assistant-knowledge.txt, the facts the AI assistant may use, from the site's
// own content (lib/site.ts, lib/content.ts), so the assistant never drifts from the pages.
// Runs before every build (npm "prebuild"). Node 24 strips the TypeScript types itself.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { SITE, NAV } = await import(path.join(root, "lib/site.ts"));
const { SOLUTIONS, PARTNERS, SERVICES, JOURNEY, LIFECYCLE, ALL_CLIENTS, MILESTONES } = await import(path.join(root, "lib/content.ts"));

const L = [];
const p = (s = "") => L.push(s);

p(`# AMS Africa: facts for the website assistant (generated ${new Date().toISOString().slice(0, 10)}; do not edit by hand)`);
p();
p("## Company");
p(`- ${SITE.legalName} ("${SITE.name}"), Lagos, Nigeria. ${SITE.description}`);
p(`- Registered in ${SITE.founded}; the team has served West African food and pharma plants since ${SITE.teamSince}.`);
p(`- Mission: ${SITE.mission} Vision: ${SITE.vision} Values: ${SITE.values.join(", ")}.`);
MILESTONES.forEach((m) => p(`- ${m.y}: ${m.t}`));
p();
p("## Contact");
p(`- Address: ${SITE.address.street}, ${SITE.address.area}, ${SITE.address.city}, ${SITE.address.country}.`);
p(`- Phone: ${SITE.phones.map((x) => x.label).join(", ")}. Email: ${SITE.email}.`);
p(`- Office hours: ${SITE.hours.map((h) => `${h.d} ${h.h}`).join("; ")} (Lagos time).`);
p("- Enquiry form: /contact/ (topics: a new line or machine, service, spare parts). Quote requests go through the form or WhatsApp.");
p();
p("## How AMS Africa works with a customer");
JOURNEY.forEach((s) => p(`${s.n}. ${s.label}: ${s.text}`));
p();
p("## Solutions (each has a page)");
SOLUTIONS.forEach((s) => {
  const partners = s.partners.map((slug) => PARTNERS.find((x) => x.slug === slug)?.name).filter(Boolean).join(", ");
  p(`- ${s.title} (/solutions/${s.slug}/): ${s.short} ${s.lead}`);
  p(`  Technology: ${s.tech.map((t) => t.name).join("; ")}.${partners ? ` Partners: ${partners}.` : ""}`);
});
p();
p("## Services (page /services/)");
SERVICES.forEach((s) => p(`- ${s.title} (/services/#${s.slug}): ${s.text} Includes: ${s.points.join(", ")}.`));
p(`- Equipment lifecycle support: ${LIFECYCLE.map((x) => `${x.phase} (${x.title.toLowerCase()})`).join(", ")}.`);
p();
p("## OEM partners (AMS Africa is a licensed partner of each; overview /partners/)");
PARTNERS.forEach((x) => {
  const page = x.text ? ` Profile: /partners/${x.slug}/.` : "";
  const about = x.text || x.blurb || "";
  p(`- ${x.name}${x.country ? ` (${x.country})` : ""}: ${x.focus}. ${about}${x.lines?.length ? ` Lines: ${x.lines.join(", ")}.` : ""}${page}`);
});
p();
p("## Clients named on the website");
p(`${ALL_CLIENTS.map((c) => c.name).join(", ")}.`);
p();
p("## Pages you may link");
p(["/", ...NAV.map((n) => n.href), "/inside-the-machine/", ...SOLUTIONS.map((s) => `/solutions/${s.slug}/`)].join(", "));

writeFileSync(path.join(root, "public/api/assistant-knowledge.txt"), L.join("\n") + "\n");
console.log(`assistant-knowledge.txt: ${L.length} lines`);

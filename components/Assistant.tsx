"use client";
// AMS Africa AI assistant: answers basic questions and hands over to a person on WhatsApp.
// Talks to /api/assistant.php (PHP on the Namecheap host, which calls Claude). Where that endpoint
// isn't available (local dev, Vercel preview, no API key yet) it answers from a small built-in
// brief and always offers WhatsApp.
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const ENDPOINT = "/api/assistant.php";
const STORE = "amsa-assistant";
const TOKEN = /\[\[WHATSAPP\]\]/gi;
const HAS_TOKEN = /\[\[WHATSAPP\]\]/i; // non-global: safe to .test() repeatedly
const SUGGESTIONS = [
  "Which machine fits my product?",
  "I need spare parts",
  "Book a service visit",
  "Who are your OEM partners?",
];
const GREETING =
  "Hello, I'm the AMS Africa assistant. I can answer questions about our machines, OEM partners and services, and point you to the right page.\n\nWhenever you'd like to talk to a person, I'll connect you to our team on WhatsApp.";

const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

function handoffText(history: Msg[]) {
  const lastBot = [...history].reverse().find((m) => m.role === "assistant")?.content ?? "";
  const summary = lastBot.match(/Request:\s*(.+)/i)?.[1]?.replace(TOKEN, "").trim();
  const asks = history.filter((m) => m.role === "user").slice(-3).map((m) => `• ${m.content}`).join("\n");
  const page = typeof location !== "undefined" && location.pathname !== "/" ? ` (page ${location.pathname})` : "";
  return `Hello AMS Africa, I was chatting with the assistant on your website${page} and would like to speak with your team.${
    summary ? `\n\nRequest: ${summary}` : asks ? `\n\nMy questions:\n${asks}` : ""
  }`;
}

// Minimal, safe markdown: **bold**, [text](/path) links to our own pages, tel:, mailto:, paragraphs.
function Rich({ text }: { text: string }) {
  const clean = text.replace(TOKEN, "").trim();
  const paras = clean.split(/\n{2,}/);
  const inline = (s: string, k: string) => {
    const parts: React.ReactNode[] = [];
    const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let i = 0;
    while ((m = re.exec(s))) {
      if (m.index > last) parts.push(s.slice(last, m.index));
      if (m[1]) parts.push(<b key={`${k}b${i++}`}>{m[1]}</b>);
      else {
        const url = m[3];
        const ok = /^(\/[\w\-/#?=&.]*|tel:\+?\d+|mailto:[^\s]+)$/.test(url);
        parts.push(ok ? <a key={`${k}a${i++}`} href={url}>{m[2]}</a> : m[2]);
      }
      last = re.lastIndex;
    }
    if (last < s.length) parts.push(s.slice(last));
    return parts;
  };
  return (
    <>
      {paras.map((p, i) => (
        <p key={i}>
          {p.split("\n").map((line, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {inline(line, `${i}-${j}`)}
            </span>
          ))}
        </p>
      ))}
    </>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  // Restore this tab's conversation (kept across page changes), then save on every change.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "[]");
      if (Array.isArray(saved) && saved.length) setHistory(saved.slice(-24));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (loaded.current) {
      try { sessionStorage.setItem(STORE, JSON.stringify(history.slice(-24))); } catch {}
    }
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [history, busy]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => field.current?.focus({ preventScroll: true }), 250);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", onKey);
    return () => { clearTimeout(t); removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Let other parts of the site open the assistant: <button data-open-assistant>
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.("[data-open-assistant]")) { e.preventDefault(); setOpen(true); }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => { setOpen(false); launcher.current?.focus({ preventScroll: true }); };

  const ask = useCallback(async (q: string) => {
    const text = q.trim().slice(0, 800);
    if (!text || busy) return;
    const next: Msg[] = [...history, { role: "user", content: text }];
    setHistory(next);
    setInput("");
    setBusy(true);
    let reply = "";
    try {
      const ctl = new AbortController();
      const to = setTimeout(() => ctl.abort(), 45000);
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-16), page: location.pathname }),
        signal: ctl.signal,
      });
      clearTimeout(to);
      const j = await r.json().catch(() => ({}));
      if (!r.ok || typeof j.reply !== "string") throw new Error(String(j.error || r.status));
      reply = j.reply;
    } catch {
      reply = offline(text);
    }
    setHistory((h) => [...h, { role: "assistant", content: reply }]);
    setBusy(false);
  }, [busy, history]);

  // Keep keyboard focus inside the open panel.
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panel.current) return;
    const f = Array.from(panel.current.querySelectorAll<HTMLElement>("button, a[href], textarea")).filter((x) => !x.hasAttribute("disabled"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <div className={`asst${open ? " is-open" : ""}`}>
      <button
        ref={launcher}
        type="button"
        className="asst-launch"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="asst-panel"
      >
        <span className="asst-launch-icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8.5 10.5h7M8.5 13.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </span>
        <span className="asst-launch-label">{open ? "Close" : "Ask AMS"}</span>
      </button>

      <div
        ref={panel}
        id="asst-panel"
        className="asst-panel"
        role="dialog"
        aria-modal="false"
        aria-label="AMS Africa assistant"
        aria-hidden={!open}
        inert={!open}
        onKeyDown={trap}
      >
        <header className="asst-head">
          <span className="asst-avatar" aria-hidden>
            <svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
          </span>
          <div>
            <p className="asst-title">AMS Africa assistant</p>
            <p className="asst-sub mono"><i aria-hidden /> AI · Instant answers</p>
          </div>
          <button type="button" className="asst-x" onClick={close} aria-label="Close the assistant">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </header>

        <div ref={log} className="asst-log" data-lenis-prevent aria-live="polite">
          <div className="asst-msg bot"><Rich text={GREETING} /></div>
          {history.map((m, i) => (
            <div key={i} className={`asst-msg ${m.role === "user" ? "me" : "bot"}`}>
              {m.role === "user" ? <p>{m.content}</p> : <Rich text={m.content} />}
              {m.role === "assistant" && HAS_TOKEN.test(m.content) && (
                <a
                  className="asst-wa-cta"
                  href={`https://wa.me/${SITE.whatsapp}`}
                  onClick={(e) => { e.currentTarget.href = waLink(handoffText(history.slice(0, i + 1))); }}
                  target="_blank"
                  rel="noopener"
                >
                  <WaIcon /> Chat with our team on WhatsApp
                </a>
              )}
            </div>
          ))}
          {busy && <div className="asst-msg bot asst-typing" aria-label="The assistant is typing"><i /><i /><i /></div>}
          {!history.length && (
            <div className="asst-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="asst-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <textarea
            ref={field}
            rows={1}
            value={input}
            maxLength={800}
            placeholder="Ask about machines, parts or service…"
            aria-label="Your question"
            onChange={(e) => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px"; }}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }}
          />
          <button type="submit" className="asst-send" disabled={busy || !input.trim()} aria-label="Send">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
          </button>
        </form>
        <div className="asst-foot">
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            onClick={(e) => { e.currentTarget.href = waLink(handoffText(history)); }}
            target="_blank"
            rel="noopener"
            className="asst-human"
          >
            <WaIcon /> Talk to a person
          </a>
          <span className="mono">AI can make mistakes. Our team confirms every quote.</span>
        </div>
      </div>
    </div>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" />
    </svg>
  );
}

/* ---------- built-in answers, used only when the AI endpoint is unavailable ---------- */
function offline(q: string) {
  const t = q.toLowerCase();
  const phones = SITE.phones.map((p) => p.label).join(", ");
  const A: [RegExp, string][] = [
    [/price|cost|how much|quote|quotation|budget|discount/, "Every line and machine is quoted per project, because the right set-up depends on your product, output and site. Share those with our team and they'll prepare a quotation.\n\nRequest: a quotation\n[[WHATSAPP]]"],
    [/spare|part|kit|format/, "We supply original spare parts, preventive maintenance kits and format parts, identified from your machine's own documentation. See [After sales & spare parts](/services/#after-sales).\n\nSend the machine make, model and the part you need, and our after-sales desk will confirm availability.\n\nRequest: spare parts\n[[WHATSAPP]]"],
    [/break|down|fault|error|alarm|urgent|not working|stopp|repair|service visit|engineer|maintenance|service/, "Our factory-trained field engineers are based in Lagos and cover installation, maintenance, repairs and preventive maintenance agreements. See [Field service](/services/#field-service).\n\nFor a breakdown, stop the machine safely, note any alarm code, and send us the make and model so the service team can respond.\n\nRequest: a service visit\n[[WHATSAPP]]"],
    [/tablet|capsule|granulat|coating|solid/, "For tablets and capsules we cover granulation, compression, coating and capsule filling, with Syntegon and solid-dosage partners such as Chamunda and Karnavati RIMEK. See [Oral solid dosage](/solutions/pharma-solids/)."],
    [/vial|ampoule|inject|steril|aseptic|blow.?fill|bfs|eye.?drop|infusion/, "For sterile liquids we supply vial, ampoule and cartridge filling, blow-fill-seal (Rommelag), isolators, freeze drying and inspection. See [Sterile liquids & fill-finish](/solutions/pharma-liquids/)."],
    [/blister|carton|label|serial|track/, "For finished medicines we cover blister packing, cartoning, labelling and track-and-trace. See [Pharma packaging & labelling](/solutions/pharma-packaging/)."],
    [/candy|sweet|confection|biscuit|bak|cereal|chocolate|snack|extru/, "For food and confectionery we supply candy, bakery, biscuit, cereal and extrusion lines, with partners such as Hansella and Carugil. See [Food & confectionery processing](/solutions/food-processing/)."],
    [/flow.?wrap|pack|pouch|sachet|bag|vffs|weigh|wrap/, "For packaging we cover flow wrapping, vertical form-fill-seal, sachets and stick packs, weighing, cartoning and case packing. See [Food & non-food packaging](/solutions/food-packaging/), or explore a flow wrapper in [3D](/inside-the-machine/)."],
    [/pallet|end of line|conveyor|stretch|bagging/, "For end of line we supply bagging, palletising, conveying and stretch hooding. See [End of line & distribution](/solutions/end-of-line/)."],
    [/boiler|steam|pump|utilit/, "For plant utilities we supply industrial steam boilers and pumping systems from Bosch Industrial and Wilo. See [Plant utilities](/solutions/utilities/)."],
    [/partner|oem|syntegon|brand|represent|manufactur/, "AMS Africa represents Syntegon and more than twenty OEMs, including Rommelag, Hansella, Coperion, Statec Binder, FlexLink, Yamato, Bosch Industrial and Wilo. See [our partners](/partners/)."],
    [/how.*work|process|deliver|ship|customs|install|commission|train/, "We work in five steps: you tell us what you want to produce, we recommend the right partner machine, bring it to your floor, install and commission it with your team, and support it for its whole life. See [How we work](/how-we-work/)."],
    [/where|address|office|location|lagos|visit/, `We're at ${SITE.address.street}, ${SITE.address.area}, ${SITE.address.city}. Office hours are Monday to Friday 09:00 to 18:00 and Saturday 09:00 to 16:00.`],
    [/contact|call|phone|email|talk|person|human|someone|sales|whatsapp/, `You can call ${phones}, email **${SITE.email}** or use the [enquiry form](/contact/). The quickest way is WhatsApp.\n\nRequest: to speak with the team\n[[WHATSAPP]]`],
  ];
  for (const [re, a] of A) if (re.test(t)) return a;
  return "I can help with our machines, OEM partners, spare parts and field service. Could you tell me a little more, for example the product you make or the machine you have? Or talk to our team directly.\n[[WHATSAPP]]";
}

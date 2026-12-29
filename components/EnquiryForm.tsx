"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { SOLUTIONS } from "@/lib/content";
import { Arrow } from "./ui";

const TOPICS = [
  { id: "new-line", label: "New machine or line" },
  { id: "parts", label: "Spare parts" },
  { id: "service", label: "Service & maintenance" },
  { id: "modernisation", label: "Modernisation" },
  { id: "partnership", label: "OEM partnership" },
  { id: "other", label: "Something else" },
];

type Status = { kind: "idle" | "sending" | "ok" | "bad"; msg?: string; href?: string };

// Posts to /api/enquiry.php (public/api/enquiry.php), a small PHP mailer that runs on the cPanel host.
// If the request fails, the visitor is offered a pre-filled email instead so no enquiry is lost.
export default function EnquiryForm() {
  const [topic, setTopic] = useState("new-line");
  const [area, setArea] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (!t) return;
    if (TOPICS.some((x) => x.id === t)) setTopic(t);
    else if (SOLUTIONS.some((s) => s.slug === t)) setArea(t);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) errs.name = "Please tell us your name.";
    const email = String(data.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email address.";
    if (String(data.get("message") || "").trim().length < 10) errs.message = "A sentence or two about the project helps us reply faster.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry.php", { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Send failed");
      setStatus({ kind: "ok", msg: "Thank you. Your enquiry is with our engineers and we will reply within one working day." });
      form.reset();
    } catch {
      const body = encodeURIComponent(
        [...data.entries()].filter(([k]) => k !== "website").map(([k, v]) => `${k}: ${v}`).join("\n"),
      );
      setStatus({ kind: "bad", href: `mailto:${SITE.email}?subject=Website%20enquiry&body=${body}` });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <span className="flabel" id="topic-label">What can we help with?</span>
        <div className="choice" role="radiogroup" aria-labelledby="topic-label">
          {TOPICS.map((t) => (
            <label key={t.id}>
              <input type="radio" name="topic" value={t.label} checked={topic === t.id} onChange={() => setTopic(t.id)} />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="f-name">Full name *</label>
          <input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
          {errors.name && <p className="err" id="e-name">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="f-company">Company</label>
          <input id="f-company" name="company" autoComplete="organization" />
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="f-email">Work email *</label>
          <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
          {errors.email && <p className="err" id="e-email">{errors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+234" />
        </div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="f-area">Solution area</label>
          <select id="f-area" name="area" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">Not sure yet</option>
            {SOLUTIONS.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-country">Country</label>
          <input id="f-country" name="country" autoComplete="country-name" defaultValue="Nigeria" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">Project details *</label>
        <textarea
          id="f-message"
          name="message"
          placeholder="Product, target output, machine model or serial number, timeline…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "e-message" : undefined}
        />
        {errors.message && <p className="err" id="e-message">{errors.message}</p>}
      </div>
      <div className="hp" aria-hidden>
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" type="submit" disabled={status.kind === "sending"}>
        <span>{status.kind === "sending" ? "Sending…" : "Send enquiry"}</span>
        <span className="dot"><Arrow /></span>
      </button>
      <p className="form-note">We use your details only to answer this enquiry. See our <a href="/privacy/" className="link">privacy notice</a>.</p>
      <div aria-live="polite">
        {status.kind === "ok" && <p className="form-status ok">{status.msg}</p>}
        {status.kind === "bad" && (
          <p className="form-status bad">
            We couldn&apos;t send the form just now. Please{" "}
            <a className="link" href={status.href}>email us your enquiry</a> or call {SITE.phones[0].label}.
          </p>
        )}
      </div>
    </form>
  );
}

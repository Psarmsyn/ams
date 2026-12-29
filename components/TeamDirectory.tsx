"use client";
import { useEffect, useRef, useState } from "react";
import { DEPTS, TEAM, portrait, type Dept, type Member } from "@/lib/team";
import { lenisRef } from "@/lib/motion";

/** Filterable staff directory. Each card opens a native <dialog> with the person's bio and skills. */
export default function TeamDirectory() {
  const [dept, setDept] = useState<"all" | Dept>("all");
  const [open, setOpen] = useState<Member | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = dept === "all" ? TEAM : TEAM.filter((m) => m.dept === dept);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); lenisRef.current?.stop(); }
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => { setOpen(null); lenisRef.current?.start(); };
  const deptLabel = (id: Dept) => DEPTS.find((d) => d.id === id)?.label ?? "";

  return (
    <>
      <div className="filters" role="group" aria-label="Filter team by department" style={{ marginBottom: 32 }}>
        <button aria-pressed={dept === "all"} onClick={() => setDept("all")}>
          Everyone<span className="mono">{TEAM.length}</span>
        </button>
        {DEPTS.map((d) => (
          <button key={d.id} aria-pressed={dept === d.id} onClick={() => setDept(d.id)}>
            {d.label}<span className="mono">{TEAM.filter((m) => m.dept === d.id).length}</span>
          </button>
        ))}
      </div>

      <ul className="team-grid" aria-live="polite">
        {list.map((m) => (
          <li key={m.id}>
            <button className="person" onClick={() => setOpen(m)} aria-haspopup="dialog">
              <span className="avatar"><img src={portrait(m.id)} alt="" loading="lazy" decoding="async" /></span>
              <span className="p-name">{m.name}</span>
              <span className="p-role">{m.role}</span>
              <span className="p-dept mono">{deptLabel(m.dept)}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} className="profile" onClose={close} onClick={(e) => e.target === dlg.current && close()} aria-labelledby="profile-name">
        {open && (
          <div className="profile-inner">
            <button className="profile-close" onClick={close} aria-label="Close profile">✕</button>
            <span className="avatar lg"><img src={portrait(open.id)} alt={`Portrait of ${open.name}`} /></span>
            <p className="mono" style={{ color: "var(--cyan-2)" }}>{deptLabel(open.dept)}</p>
            <h2 id="profile-name" className="h-m">{open.name}</h2>
            <p className="p-role" style={{ marginTop: 6 }}>{open.role}</p>
            <p className="muted" style={{ marginTop: 18 }}>{open.bio}</p>
            <p className="mono muted" style={{ margin: "22px 0 10px" }}>Core expertise</p>
            <div className="chips">{open.skills.map((s) => <span key={s}>{s}</span>)}</div>
            <a className="link" href={`/contact/`} style={{ marginTop: 26 }}>Contact the team →</a>
          </div>
        )}
      </dialog>
    </>
  );
}

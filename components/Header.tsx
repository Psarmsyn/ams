"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { SOLUTIONS, IMG } from "@/lib/content";
import { HexMark, Btn, Arrow } from "./ui";
import { lenisRef } from "@/lib/motion";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="AMS Africa, home">
      <HexMark className="mark" />
      <span className="word" aria-hidden>
        <span>AMS</span>
        <span>AFRICA</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setOnDark(!!document.querySelector("[data-dark-hero]"));
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const cls = ["header", scrolled && "scrolled", hidden && !open && "hidden", onDark && "on-dark", open && "menu-open"].filter(Boolean).join(" ");

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={cls}>
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            {NAV.map((n) =>
              n.href === "/solutions/" ? (
                <div className="has-sub" key={n.href}>
                  <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                    {n.label}
                  </Link>
                  <div className="mega">
                    <div className="mega-list">
                      {SOLUTIONS.map((s) => (
                        <Link key={s.slug} href={`/solutions/${s.slug}/`}>
                          <span className="mono">{s.index}</span>
                          <strong>{s.title}</strong>
                          <em>{s.sector}</em>
                        </Link>
                      ))}
                    </div>
                    <Link href="/services/" className="mega-feature">
                      <img src={IMG.fieldParts.src} alt="" />
                      <span className="eyebrow" style={{ color: "rgba(255,255,255,.7)" }}>Lifecycle service</span>
                      <strong className="h-s" style={{ marginTop: 10 }}>Installed by us. Kept running by us.</strong>
                      <p>Commissioning, spare parts and field engineers based in Lagos.</p>
                    </Link>
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              ),
            )}
          </nav>
          <div className="header-cta">
            <Btn href="/contact/">Request a quote</Btn>
            <button className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
              <span className="mono">0{i + 1}</span>
            </Link>
          ))}
        </nav>
        <div className="mm-foot">
          <a href={SITE.phones[0].href}>{SITE.phones[0].label}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>
            {SITE.address.street}, {SITE.address.area}, {SITE.address.city}
          </span>
          <Link href="/contact/" className="link" style={{ marginTop: 16, color: "var(--cyan)" }} onClick={() => setOpen(false)}>
            Request a quote <Arrow />
          </Link>
        </div>
      </div>
    </>
  );
}

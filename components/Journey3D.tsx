"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getGsap, isFinePointer, lenisRef, prefersReducedMotion } from "@/lib/motion";
import { Arrow } from "./ui";

/** AMS Africa's way of working, from first contact to aftersales. */
export const JOURNEY = [
  {
    n: "01",
    label: "Reach out",
    title: "Tell us what you want to produce.",
    text: "Call, email or use our enquiry form. Our engineers start with your product, target output, floor space and budget.",
    cta: { href: "/contact/", label: "Start an enquiry" },
  },
  {
    n: "02",
    label: "Expert advice",
    title: "We match you with the right machine.",
    text: "From our OEM partners' portfolios, Syntegon, Rommelag, Yamato and more, we recommend the machine and line set-up that fits your product, with a clear quotation.",
    cta: { href: "/partners/", label: "Our OEM partners" },
  },
  {
    n: "03",
    label: "Delivery",
    title: "We bring it down to you.",
    text: "We manage the journey from the OEM's factory in Europe or Asia to your floor: shipping, customs clearance and site delivery, with one partner accountable.",
    cta: { href: "/services/#logistics", label: "Logistics & supply" },
  },
  {
    n: "04",
    label: "Installation & start-up",
    title: "Our engineers get you producing.",
    text: "Installation, commissioning and acceptance on your floor, with operator training and an engineer alongside your team until the line holds its output.",
    cta: { href: "/services/#field-service", label: "Field service" },
  },
  {
    n: "05",
    label: "Aftersales",
    title: "We stay for the life of the machine.",
    text: "Original spare parts, preventive maintenance and field service when you need it, plus upgrades as your production grows.",
    cta: { href: "/services/#after-sales", label: "Aftersales support" },
  },
];

/** Progress runs 0 → SPAN: one unit per step, with a short dwell on the last one. */
const SPAN = 4.6;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const stepOf = (p: number) => Math.min(JOURNEY.length - 1, Math.floor(p + 0.25));

type Three = typeof import("three");
type RBox = typeof import("three/addons/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry;
type Room = typeof import("three/addons/environments/RoomEnvironment.js").RoomEnvironment;

export default function Journey3D() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const prog = useRef(0);
  const fills = useRef<(HTMLElement | null)[]>([]);
  const range = useRef<{ start: number; end: number } | null>(null);
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  const setProgress = (p: number) => {
    prog.current = clamp(p, 0, SPAN);
    fills.current.forEach((el, i) => {
      if (el) el.style.transform = `scaleX(${clamp((prog.current - i) / (i === JOURNEY.length - 1 ? SPAN - i : 1))})`;
    });
    setStep(stepOf(prog.current));
  };

  // Scroll: pin the stage and turn scroll distance into journey progress
  useEffect(() => {
    setProgress(0);
    if (prefersReducedMotion()) return;
    const { ScrollTrigger } = getGsap();
    const trig = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: () => "+=" + window.innerHeight * (window.innerWidth < 900 ? 3.6 : 4.4),
      pin: pin.current,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setProgress(self.progress * SPAN),
      onRefresh: (self) => {
        range.current = { start: self.start, end: self.end };
      },
    });
    range.current = { start: trig.start, end: trig.end };
    ScrollTrigger.refresh();
    return () => trig.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 3D: load three.js when the section comes near
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        Promise.all([
          import("three"),
          import("three/addons/geometries/RoundedBoxGeometry.js"),
          import("three/addons/environments/RoomEnvironment.js"),
        ])
          .then(([THREE, rb, re]) => {
            if (disposed) return;
            cleanup = mount(THREE, rb.RoundedBoxGeometry, re.RoomEnvironment, el, () => prog.current);
            setState("ready");
          })
          .catch((err) => {
            console.warn("3D journey unavailable", err);
            setState("failed");
          });
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => {
      disposed = true;
      io.disconnect();
      cleanup?.();
    };
  }, []);

  const go = (i: number) => {
    const p = Math.min(SPAN, i + 0.6);
    const r = range.current;
    if (!r || prefersReducedMotion()) return setProgress(p);
    const y = r.start + (p / SPAN) * (r.end - r.start);
    if (lenisRef.current) lenisRef.current.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={section} className="jr" id="how-we-work" aria-labelledby="jr-title">
      <div ref={pin} className="jr-pin">
        <div className={`jr-stage is-${state}`} ref={host} aria-hidden />
        <div className="jr-shade" aria-hidden />
        <div className="wrap jr-ui">
          <header className="jr-head">
            <p className="eyebrow">How we work · Interactive 3D</p>
            <h2 id="jr-title" className="jr-title">
              From first call to <span className="accent">full production.</span>
            </h2>
          </header>
          <ol className="jr-steps">
            {JOURNEY.map((s, i) => (
              <li key={s.n} className={`jr-step${i === step ? " is-active" : ""}`} aria-current={i === step ? "step" : undefined}>
                <p className="jr-n mono">
                  <span>{s.n}</span> / 05 · {s.label}
                </p>
                <h3 className="jr-h">{s.title}</h3>
                <p className="jr-p">{s.text}</p>
                <Link className="link jr-link" href={s.cta.href} tabIndex={i === step ? 0 : -1}>
                  {s.cta.label} <Arrow />
                </Link>
              </li>
            ))}
          </ol>
          <div className="jr-rail" role="group" aria-label="Steps of how we work">
            {JOURNEY.map((s, i) => (
              <button
                key={s.n}
                type="button"
                className={`jr-tab${i === step ? " is-active" : ""}`}
                onClick={() => go(i)}
                aria-label={`Step ${s.n}: ${s.label}`}
              >
                <span className="jr-track">
                  <i ref={(el) => { fills.current[i] = el; }} />
                </span>
                <span className="jr-tn mono">{s.n}</span>
                <span className="jr-tl">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ */

function mount(THREE: Three, RoundedBox: RBox, RoomEnv: Room, el: HTMLDivElement, getP: () => number) {
  const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const reduced = prefersReducedMotion();
  const fine = isFinePointer();
  let w = el.clientWidth || 1;
  let h = el.clientHeight || 1;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setSize(w, h);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a131b, 26, 62);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnv(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.5;

  const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x0a1117, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);

  const disposables: { dispose: () => void }[] = [];
  const keep = <X extends { dispose: () => void }>(x: X) => (disposables.push(x), x);
  const std = (o: ConstructorParameters<typeof THREE.MeshStandardMaterial>[0]) => keep(new THREE.MeshStandardMaterial(o));
  const glow = (color = 0x19a7e0, opacity = 1) =>
    keep(new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false }));

  const M = {
    ground: std({ color: 0x0c151c, roughness: 0.95 }),
    white: std({ color: 0xe6eaee, roughness: 0.5, metalness: 0.05 }),
    wall: std({ color: 0xd2d9df, roughness: 0.85 }),
    floor: std({ color: 0x8e99a3, roughness: 0.9 }),
    steel: std({ color: 0xb9c3cc, roughness: 0.32, metalness: 0.8 }),
    dark: std({ color: 0x1d2a34, roughness: 0.6, metalness: 0.2 }),
    belt: std({ color: 0x20292f, roughness: 0.8 }),
    cyan: std({ color: 0x19a7e0, emissive: 0x19a7e0, emissiveIntensity: 0.5, roughness: 0.4 }),
    cyanMatte: std({ color: 0x1689bd, roughness: 0.55 }),
    glass: std({ color: 0xa9dcf2, roughness: 0.05, transparent: true, opacity: 0.2, depthWrite: false }),
    window: std({ color: 0x0f2a3a, emissive: 0x19a7e0, emissiveIntensity: 0.35, roughness: 0.3 }),
    water: std({ color: 0x0b2638, roughness: 0.15, metalness: 0.4 }),
    concrete: std({ color: 0x4c5660, roughness: 0.95 }),
    road: std({ color: 0x141b21, roughness: 0.9 }),
    marking: std({ color: 0xcfd6dc, roughness: 0.6 }),
    wood: std({ color: 0xc49a62, roughness: 0.85 }),
    batten: std({ color: 0x9c7442, roughness: 0.9 }),
    product: std({ color: 0x8a5232, roughness: 0.6 }),
    pack: std({ color: 0xf0f4f6, roughness: 0.35, metalness: 0.1 }),
    hull: std({ color: 0x23313c, roughness: 0.55, metalness: 0.3 }),
    red: std({ color: 0xb23a30, roughness: 0.6 }),
    greyBox: std({ color: 0x6f7a84, roughness: 0.7 }),
    coverall: std({ color: 0x24333f, roughness: 0.75 }),
    client: std({ color: 0x7c8893, roughness: 0.7 }),
    skin: std({ color: 0x6a4934, roughness: 0.7 }),
    tyre: std({ color: 0x111111, roughness: 0.9 }),
    green: std({ color: 0x1d5a33, emissive: 0x27c26a, emissiveIntensity: 0.05 }),
    amber: std({ color: 0x6d5215, emissive: 0xf0b429, emissiveIntensity: 0.05 }),
    redLamp: std({ color: 0x5e1d19, emissive: 0xe5484d, emissiveIntensity: 0.05 }),
  };

  type Parent = InstanceType<Three["Object3D"]>;
  const mesh = (g: import("three").BufferGeometry, m: InstanceType<Three["Material"]>, x: number, y: number, z: number, parent: Parent, shadow = true) => {
    const o = new THREE.Mesh(keep(g), m);
    o.position.set(x, y, z);
    o.castShadow = shadow;
    o.receiveShadow = shadow;
    parent.add(o);
    return o;
  };
  const box = (sx: number, sy: number, sz: number, m: InstanceType<Three["Material"]>, x: number, y: number, z: number, parent: Parent = scene, r = 0) =>
    mesh(r > 0 ? new RoundedBox(sx, sy, sz, 2, r) : new THREE.BoxGeometry(sx, sy, sz), m, x, y, z, parent);
  const cyl = (rt: number, rb: number, hh: number, m: InstanceType<Three["Material"]>, x: number, y: number, z: number, parent: Parent = scene, seg = 24) =>
    mesh(new THREE.CylinderGeometry(rt, rb, hh, seg), m, x, y, z, parent);
  const group = (x = 0, y = 0, z = 0, parent: Parent = scene) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };

  // Canvas helpers (labels, screens, icons)
  const canvasTex = (cw: number, ch: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    draw(c.getContext("2d")!);
    const t = keep(new THREE.CanvasTexture(c));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return { t, c };
  };
  const font = (px: number, weight = 600) => `${weight} ${px}px "Helvetica Neue", Arial, sans-serif`;
  const labels: { s: InstanceType<Three["Sprite"]>; steps: number[] }[] = [];
  const label = (text: string, x: number, y: number, z: number, scale = 1, steps: number[] = [0]) => {
    const { t } = canvasTex(640, 120, (c) => {
      c.font = font(44);
      const tw = c.measureText(text).width;
      const bw = Math.min(620, tw + 100);
      const x0 = (640 - bw) / 2;
      c.fillStyle = "rgba(10,17,23,0.82)";
      c.beginPath();
      c.roundRect(x0, 18, bw, 84, 42);
      c.fill();
      c.strokeStyle = "rgba(255,255,255,0.22)";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#19a7e0";
      c.beginPath();
      c.arc(x0 + 40, 60, 9, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fff";
      c.textBaseline = "middle";
      c.fillText(text, x0 + 62, 62);
    });
    const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false })));
    s.scale.set(3.2 * scale, 0.6 * scale, 1);
    s.position.set(x, y, z);
    s.renderOrder = 10;
    scene.add(s);
    labels.push({ s, steps });
    return s;
  };
  const checkTex = canvasTex(256, 256, (c) => {
    c.fillStyle = "#19a7e0";
    c.beginPath();
    c.arc(128, 128, 112, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 26;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(78, 132);
    c.lineTo(114, 168);
    c.lineTo(180, 96);
    c.stroke();
  }).t;
  const check = (x: number, y: number, z: number) => {
    const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: checkTex, transparent: true, depthTest: false, toneMapped: false })));
    s.position.set(x, y, z);
    s.scale.setScalar(0.001);
    s.renderOrder = 11;
    scene.add(s);
    return s;
  };

  const person = (x: number, z: number, helmet: boolean, ry = Math.PI, parent: Parent = scene) => {
    const g = group(x, 0, z, parent);
    g.rotation.y = ry;
    const body = helmet ? M.coverall : M.client;
    box(0.09, 0.42, 0.11, body, -0.06, 0.21, 0, g);
    box(0.09, 0.42, 0.11, body, 0.06, 0.21, 0, g);
    mesh(new THREE.CapsuleGeometry(0.13, 0.28, 4, 10), body, 0, 0.66, 0, g);
    mesh(new THREE.SphereGeometry(0.1, 16, 12), M.skin, 0, 0.98, 0, g);
    if (helmet) {
      mesh(new THREE.SphereGeometry(0.118, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.cyan, 0, 1.0, 0, g);
      box(0.27, 0.06, 0.02, M.cyan, 0, 0.72, -0.13, g); // hi-vis band
    }
    return g;
  };
  const wheel = (x: number, y: number, z: number, parent: Parent, r = 0.13) => {
    const wm = mesh(new THREE.CylinderGeometry(r, r, 0.1, 16), M.tyre, x, y, z, parent);
    wm.rotation.x = Math.PI / 2;
    return wm;
  };

  /* ---------- Ground, grid, route ---------- */
  const ground = mesh(new THREE.PlaneGeometry(200, 80), M.ground, 18, 0, 0, scene);
  ground.rotation.x = -Math.PI / 2;
  ground.castShadow = false;
  const grid = new THREE.GridHelper(200, 200, 0x1b3a52, 0x13212c);
  (grid.material as InstanceType<Three["Material"]>).transparent = true;
  (grid.material as InstanceType<Three["Material"]>).opacity = 0.55;
  grid.position.set(18, 0.003, 0);
  scene.add(grid);
  keep(grid.geometry as unknown as { dispose: () => void });
  keep(grid.material as InstanceType<Three["Material"]>);

  const route = new THREE.CatmullRomCurve3(
    [V3(-2.8, 0.03, 1.3), V3(2.4, 0.03, 1.3), V3(6.5, 0.03, 2.3), V3(11, 0.03, 2.3), V3(15.5, 0.03, 2.3), V3(19.5, 0.03, 2.0), V3(26, 0.03, 2.0), V3(30.5, 0.03, 2.0), V3(33, 0.03, 0.9)],
    false,
    "centripetal",
  );
  const TUBE = 480;
  mesh(new THREE.TubeGeometry(route, TUBE, 0.03, 6), glow(0x19a7e0, 0.16), 0, 0, 0, scene, false);
  const lit = mesh(new THREE.TubeGeometry(route, TUBE, 0.05, 6), glow(0x19a7e0, 0.95), 0, 0, 0, scene, false);
  lit.geometry.setDrawRange(0, 0);
  const packet = mesh(new THREE.SphereGeometry(0.11, 16, 12), glow(0x7fd6ff, 1), 0, 0.12, 0, scene, false);
  const packetLight = new THREE.PointLight(0x19a7e0, 2.2, 3.5, 2);
  scene.add(packetLight);
  // progress → position along the route, keyed to each step's story beat
  const ROUTE_KEYS: [number, number][] = [[0, 0], [0.55, 0.144], [1.6, 0.386], [2.55, 0.64], [3.35, 1]];
  const routeU = (p: number) => {
    for (let k = 1; k < ROUTE_KEYS.length; k++) {
      const [p0, u0] = ROUTE_KEYS[k - 1];
      const [p1, u1] = ROUTE_KEYS[k];
      if (p <= p1) return u0 + (u1 - u0) * clamp((p - p0) / (p1 - p0));
    }
    return 1;
  };

  /* ---------- 01 Reach out: your factory → AMS Africa ---------- */
  const f0 = group(-2.8, 0, -0.5);
  box(2.8, 1.2, 2.0, M.wall, 0, 0.6, 0, f0, 0.04);
  for (let k = 0; k < 3; k++) {
    const roof = box(1.02, 0.06, 2.04, M.white, -0.93 + k * 0.93, 1.45, 0, f0);
    roof.rotation.z = 0.48;
    box(0.04, 0.44, 1.96, M.window, -0.47 + k * 0.93, 1.42, 0, f0);
  }
  cyl(0.11, 0.14, 1.1, M.steel, 1.05, 1.75, -0.55, f0);
  for (let k = 0; k < 4; k++) box(0.42, 0.26, 0.03, M.window, -0.95 + k * 0.52, 0.78, 1.01, f0);
  box(0.6, 0.72, 0.04, M.dark, 0.95, 0.36, 1.01, f0);
  label("Your factory", -2.8, 2.75, -0.5, 0.9, [0]);

  const hub = group(2.4, 0, -0.5);
  const hubBody = cyl(1.2, 1.2, 1.5, M.white, 0, 0.75, 0, hub, 6);
  hubBody.rotation.y = Math.PI / 6;
  const band = cyl(1.22, 1.22, 0.22, M.window, 0, 0.95, 0, hub, 6);
  band.rotation.y = Math.PI / 6;
  const cap = cyl(1.26, 1.26, 0.07, M.cyan, 0, 1.53, 0, hub, 6);
  cap.rotation.y = Math.PI / 6;
  const hexMark = mesh(new THREE.TorusGeometry(0.42, 0.065, 8, 6), M.cyan, 0, 2.35, 0, hub, false);
  label("AMS Africa · Lagos", 2.4, 3.35, -0.5, 0.9, [0]);
  const pulses = [0, 1].map(() => {
    const r = mesh(new THREE.RingGeometry(1.25, 1.38, 6), glow(0x19a7e0, 0), 0, 0.02, 0, hub, false);
    r.rotation.x = -Math.PI / 2;
    return r;
  });

  const env = group(-2.8, 2.0, -0.5);
  box(0.5, 0.33, 0.04, M.white, 0, 0, 0, env);
  const flapA = box(0.3, 0.025, 0.045, M.cyan, -0.12, 0.06, 0, env);
  flapA.rotation.z = -0.55;
  const flapB = box(0.3, 0.025, 0.045, M.cyan, 0.12, 0.06, 0, env);
  flapB.rotation.z = 0.55;
  const envFrom = V3(-2.8, 2.0, -0.5);
  const envTo = V3(2.4, 2.35, -0.5);

  /* ---------- 02 Expert advice: choosing from the OEM portfolio ---------- */
  box(7.4, 0.12, 3.1, M.dark, 11, 0.06, -0.65, scene, 0.03);
  box(7.4, 2.3, 0.14, M.wall, 11, 1.15, -2.2);
  const signTex = canvasTex(1024, 160, (c) => {
    c.fillStyle = "#0a1117";
    c.fillRect(0, 0, 1024, 160);
    c.fillStyle = "#19a7e0";
    c.fillRect(0, 0, 10, 160);
    c.fillStyle = "#fff";
    c.font = font(46, 700);
    c.fillText("OEM PARTNER PORTFOLIO", 44, 70);
    c.fillStyle = "rgba(255,255,255,.6)";
    c.font = font(26, 500);
    c.fillText("SYNTEGON  ·  ROMMELAG  ·  HANSELLA  ·  YAMATO  ·  FLEXLINK  ·  COPERION", 44, 122);
  }).t;
  mesh(new THREE.PlaneGeometry(5.6, 0.875), keep(new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false })), 11, 1.7, -2.12, scene, false);

  const plinthX = [8.8, 11, 13.2];
  const rings = plinthX.map((x) => {
    box(1.8, 0.18, 1.35, M.white, x, 0.21, -0.65, scene, 0.04);
    const r = mesh(new THREE.RingGeometry(1.02, 1.1, 48), glow(0x19a7e0, 0.14), x, 0.31, -0.65, scene, false);
    r.rotation.x = -Math.PI / 2;
    return r;
  });
  // A: vertical bagger
  const optA = group(8.8, 0.3, -0.65);
  box(0.8, 1.5, 0.72, M.white, 0, 0.75, 0, optA, 0.04);
  box(0.6, 0.5, 0.05, M.glass, 0, 0.7, 0.38, optA);
  const coneA = mesh(new THREE.ConeGeometry(0.28, 0.4, 20), M.steel, 0, 1.72, 0, optA);
  coneA.rotation.x = Math.PI;
  // B: flow wrapper (the recommended machine)
  const optB = group(11, 0.3, -0.65);
  box(1.6, 0.5, 0.6, M.white, 0, 0.25, 0, optB, 0.04);
  box(1.75, 0.05, 0.5, M.steel, 0, 0.53, 0, optB);
  box(0.5, 0.36, 0.52, M.glass, 0.3, 0.74, 0, optB);
  const reelB = cyl(0.24, 0.24, 0.1, M.white, -0.4, 1.02, -0.1, optB);
  reelB.rotation.x = Math.PI / 2;
  box(0.2, 0.14, 0.03, M.window, 0.72, 0.85, 0.2, optB);
  // C: cartoner
  const optC = group(13.2, 0.3, -0.65);
  box(1.35, 0.8, 0.72, M.white, 0, 0.4, 0, optC, 0.04);
  box(1.25, 0.36, 0.62, M.glass, 0, 0.98, 0, optC);
  for (let k = 0; k < 3; k++) box(0.22, 0.16, 0.16, M.pack, -0.35 + k * 0.32, 0.88, 0.05, optC);
  const beam = mesh(new THREE.PlaneGeometry(0.08, 2.2), glow(0x19a7e0, 0.6), 8, 1.2, -0.65, scene, false);
  beam.rotation.y = Math.PI / 2;
  const beamWide = mesh(new THREE.PlaneGeometry(1.6, 2.2), glow(0x19a7e0, 0.12), 8, 1.2, -0.65, scene, false);
  beamWide.rotation.y = Math.PI / 2;
  person(10.1, 1.05, true);
  person(11.8, 1.15, false, Math.PI - 0.3);
  const checkB = check(11, 2.35, -0.65);
  label("Expert advice", 11, 3.05, -2.0, 0.9, [1]);

  /* ---------- 03 Delivery: ship → crane → truck ---------- */
  const water = mesh(new THREE.PlaneGeometry(10, 6), M.water, 19.5, 0.01, -3.4, scene, false);
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  box(10, 0.28, 0.5, M.concrete, 19.5, 0.12, -0.35);
  box(7.5, 0.04, 2.6, M.concrete, 23.2, 0.02, 0.95);
  // road with markings
  box(24, 0.02, 0.9, M.road, 31, 0.012, 2.0);
  for (let k = 0; k < 22; k++) box(0.45, 0.01, 0.05, M.marking, 20 + k * 1.05, 0.03, 2.0);

  const ship = group(13.5, 0, -2.3);
  box(3.8, 0.55, 1.15, M.hull, 0, 0.28, 0, ship, 0.12);
  box(3.82, 0.1, 1.17, M.red, 0, 0.06, 0, ship);
  box(0.75, 0.62, 0.95, M.white, -1.35, 0.86, 0, ship, 0.04);
  box(0.6, 0.12, 0.9, M.window, -1.35, 1.0, 0.02, ship);
  cyl(0.11, 0.13, 0.4, M.cyan, -1.55, 1.36, 0, ship);
  box(0.95, 0.45, 0.5, M.greyBox, -0.35, 0.8, -0.24, ship);
  box(0.95, 0.45, 0.5, M.red, -0.35, 0.8, 0.27, ship);
  box(0.95, 0.45, 0.5, M.greyBox, 1.25, 0.8, -0.24, ship);
  const shipLabel = label("From Europe & Asia", 13.5, 2.3, -2.3, 0.85, [2]);
  const SHIP_DOCK = 20.6;
  const CRANE_X = 21.2;
  // the AMS shipment
  const cargo = box(0.95, 0.45, 0.5, M.cyanMatte, 0, 0, 0, scene, 0.02);

  const crane = group(CRANE_X, 0, 0);
  box(0.22, 3.0, 0.22, M.cyanMatte, 0, 1.5, 0.15, crane);
  box(0.22, 3.0, 0.22, M.cyanMatte, 0, 1.5, -0.75, crane);
  box(0.2, 0.22, 5.4, M.cyanMatte, 0, 3.05, -0.6, crane);
  box(0.36, 0.3, 0.5, M.white, 0, 2.95, 1.6, crane);
  const trolley = box(0.34, 0.16, 0.34, M.white, 0, 2.88, -2.3, crane);
  const cable = box(0.03, 1, 0.03, M.dark, 0, 2.3, -2.3, crane);
  label("Lagos port", CRANE_X + 2.6, 1.15, 0.7, 0.85, [2]);

  const truck = group(CRANE_X - 0.1, 0, 2.0);
  box(2.1, 0.14, 0.82, M.dark, 0, 0.42, 0, truck);
  box(0.72, 0.72, 0.86, M.white, 1.5, 0.62, 0, truck, 0.08);
  box(0.06, 0.3, 0.7, M.window, 1.87, 0.78, 0, truck);
  box(0.74, 0.08, 0.88, M.cyan, 1.5, 0.42, 0, truck);
  for (const x of [-0.7, -0.4, 1.4]) for (const z of [-0.38, 0.38]) wheel(x, 0.14, z, truck);

  /* ---------- 04 Installation & start-up: your production floor ---------- */
  const FX = 33.6;
  box(7.2, 0.06, 3.8, M.floor, FX, 0.03, -0.75);
  box(7.2, 2.5, 0.14, M.wall, FX, 1.25, -2.65);
  box(0.14, 2.5, 3.8, M.wall, FX - 3.6, 1.25, -0.75);
  box(6.4, 0.32, 0.03, M.window, FX, 1.9, -2.57);
  for (const [sx, sz, x, z] of [[4.4, 0.04, FX, 0.25], [4.4, 0.04, FX, -1.95], [0.04, 2.2, FX - 2.2, -0.85], [0.04, 2.2, FX + 2.2, -0.85]] as const)
    box(sx, 0.012, sz, M.cyan, x, 0.065, z);
  label("Your production floor", FX, 3.25, -2.4, 0.9, [3, 4]);

  const machine = group(FX, 0.06, -0.85);
  box(3.0, 0.68, 0.74, M.white, 0, 0.34, 0, machine, 0.05);
  box(3.25, 0.05, 0.58, M.steel, 0, 0.71, 0, machine);
  // parts that engineers fit during installation (dropped in from above)
  const part = (build: (g: InstanceType<Three["Group"]>) => void) => {
    const g = group(0, 0, 0, machine);
    build(g);
    return g;
  };
  const parts = [
    part((g) => {
      box(1.3, 0.06, 0.34, M.belt, -1.0, 0.77, 0, g);
      box(0.9, 0.06, 0.34, M.belt, 1.15, 0.77, 0, g);
    }),
    part((g) => {
      box(0.5, 0.42, 0.56, M.white, 0.42, 0.98, 0, g, 0.04);
      box(1.25, 0.5, 0.62, M.glass, 0.1, 1.0, 0, g);
    }),
    part((g) => {
      box(0.06, 0.85, 0.06, M.steel, -0.35, 1.15, -0.28, g);
      const r = cyl(0.3, 0.3, 0.12, M.white, -0.35, 1.58, -0.12, g, 32);
      r.rotation.x = Math.PI / 2;
      r.name = "reel";
    }),
    part((g) => {
      box(0.05, 0.9, 0.05, M.steel, 1.55, 1.15, 0.33, g);
      box(0.46, 0.32, 0.05, M.dark, 1.55, 1.62, 0.36, g);
    }),
    part((g) => {
      box(0.05, 0.4, 0.05, M.steel, 1.42, 0.95, -0.3, g);
      cyl(0.055, 0.055, 0.1, M.green, 1.42, 1.2, -0.3, g, 16);
      cyl(0.055, 0.055, 0.1, M.amber, 1.42, 1.31, -0.3, g, 16);
      cyl(0.055, 0.055, 0.1, M.redLamp, 1.42, 1.42, -0.3, g, 16);
    }),
  ];
  const reel = machine.getObjectByName("reel")!;
  // HMI screen
  let screenMode = "";
  const screen = canvasTex(256, 176, () => {});
  const screenMat = keep(new THREE.MeshBasicMaterial({ map: screen.t, toneMapped: false }));
  mesh(new THREE.PlaneGeometry(0.4, 0.275), screenMat, 1.55, 1.62, 0.39, parts[3], false);
  const drawScreen = (mode: "idle" | "run" | "ok") => {
    if (mode === screenMode) return;
    screenMode = mode;
    const c = screen.c.getContext("2d")!;
    c.fillStyle = "#08131b";
    c.fillRect(0, 0, 256, 176);
    c.fillStyle = mode === "idle" ? "#f0b429" : "#27c26a";
    c.fillRect(0, 0, 256, 34);
    c.fillStyle = "#08131b";
    c.font = font(20, 700);
    c.fillText(mode === "idle" ? "SETUP" : mode === "run" ? "RUNNING" : "SERVICE OK", 12, 24);
    c.fillStyle = "#19a7e0";
    for (let k = 0; k < 9; k++) {
      const bh = mode === "idle" ? 8 : 30 + ((k * 37) % 60);
      c.fillRect(16 + k * 26, 160 - bh, 16, bh);
    }
    screen.t.needsUpdate = true;
  };
  drawScreen("idle");

  // products
  const N = 9;
  const PITCH = 0.38;
  const P_START = -1.65;
  const LOOP = N * PITCH;
  const barGeo = keep(new THREE.BoxGeometry(0.22, 0.07, 0.13));
  const packGeo = keep(new THREE.BoxGeometry(0.28, 0.09, 0.16));
  const items = Array.from({ length: N }, () => {
    const bar = new THREE.Mesh(barGeo, M.product);
    const pk = new THREE.Mesh(packGeo, M.pack);
    bar.castShadow = pk.castShadow = true;
    machine.add(bar, pk);
    return { bar, pk };
  });

  // crate around the machine
  const crate = group(0, 0, 0, machine);
  const CW = 3.4;
  const CD = 1.0;
  const CH = 1.1;
  const panel = (sx: number, sz: number, px: number, pz: number) => {
    const pivot = group(px, 0, pz, crate);
    box(sx, CH, sz, M.wood, 0, CH / 2, 0, pivot);
    if (sx > sz) for (const y of [0.18, 0.92]) box(sx * 0.98, 0.09, sz + 0.03, M.batten, 0, y, 0, pivot);
    else for (const y of [0.18, 0.92]) box(sx + 0.03, 0.09, sz * 0.96, M.batten, 0, y, 0, pivot);
    return pivot;
  };
  const crateFront = panel(CW, 0.05, 0, CD / 2);
  const crateBack = panel(CW, 0.05, 0, -CD / 2);
  const crateLeft = panel(0.05, CD, -CW / 2, 0);
  const crateRight = panel(0.05, CD, CW / 2, 0);
  const crateTop = group(0, CH, 0, crate);
  box(CW + 0.06, 0.06, CD + 0.06, M.wood, 0, 0.03, 0, crateTop);
  box(CW * 0.9, 0.04, 0.12, M.batten, 0, 0.08, 0, crateTop);

  const eng1 = person(FX - 1.3, 0.45, true);
  const eng2 = person(FX + 1.05, 0.5, true, Math.PI + 0.35);
  const clientP = person(FX + 2.85, -0.1, false, -Math.PI / 2 - 0.4);
  const checkM = check(FX + 0.6, 2.45, -0.85);

  /* ---------- 05 Aftersales: the AMS service van ---------- */
  const van = group(46, 0, 2.0);
  box(1.55, 0.78, 0.8, M.white, -0.1, 0.58, 0, van, 0.1);
  box(0.5, 0.5, 0.78, M.white, 0.85, 0.46, 0, van, 0.08);
  box(0.05, 0.28, 0.66, M.window, 1.1, 0.6, 0, van);
  box(1.56, 0.08, 0.81, M.cyan, -0.1, 0.36, 0, van);
  const vanTex = canvasTex(512, 128, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 512, 128);
    c.fillStyle = "#0a1117";
    c.font = font(46, 800);
    c.fillText("AMS AFRICA", 24, 62);
    c.fillStyle = "#19a7e0";
    c.font = font(30, 700);
    c.fillText("FIELD SERVICE", 26, 106);
  }).t;
  const sideMat = keep(new THREE.MeshBasicMaterial({ map: vanTex, toneMapped: false }));
  mesh(new THREE.PlaneGeometry(1.2, 0.3), sideMat, -0.1, 0.68, 0.405, van, false);
  for (const x of [-0.55, 0.7]) for (const z of [-0.38, 0.38]) wheel(x, 0.14, z, van, 0.14);
  const vanLabel = label("AMS service", 46, 1.9, 2.0, 0.85, [4]);
  const tech = person(0, 0, true, 0);
  tech.visible = false;
  const spare = group(0, 0, 0);
  box(0.26, 0.2, 0.2, M.cyanMatte, 0, 0, 0, spare, 0.02);
  const spareRing = mesh(new THREE.RingGeometry(0.22, 0.26, 32), glow(0x19a7e0, 0.8), 0, 0, 0, spare, false);
  spare.visible = false;

  /* ---------- Camera path ---------- */
  type Pose = { t: InstanceType<Three["Vector3"]>; o: InstanceType<Three["Vector3"]> };
  const POSES: Pose[] = [
    { t: V3(-0.3, 1.0, -0.3), o: V3(2.2, 4.4, 10.5) },
    { t: V3(11, 1.0, -0.8), o: V3(-1.4, 3.8, 9.2) },
    { t: V3(21.2, 0.6, -0.9), o: V3(2.6, 7.0, 10.5) },
    { t: V3(33.6, 1.0, -0.8), o: V3(-2.0, 3.8, 8.8) },
    { t: V3(36.0, 0.9, 0.4), o: V3(4.2, 3.6, 8.6) },
  ];
  const tmpT = V3();
  const tmpP = V3();
  const camT = V3();
  const camP = V3();
  const frame = (pose: Pose, outT: InstanceType<Three["Vector3"]>, outP: InstanceType<Three["Vector3"]>) => {
    const a = w / h;
    const dist = a < 0.75 ? 2.25 : a < 1.15 ? 1.6 : 1.28;
    outT.copy(pose.t);
    // keep the scene clear of the copy: right of it on wide screens, above it on tall ones
    if (a >= 1.15) outT.x -= 1.9;
    else outT.y -= a < 0.75 ? 0.3 : 0.4;
    outP.copy(outT).addScaledVector(pose.o, dist);
  };
  const poseAt = (p: number) => {
    const i = Math.min(POSES.length - 1, Math.floor(p));
    const j = Math.min(POSES.length - 1, i + 1);
    const f = p - i;
    const k = i === j ? 0 : smooth(clamp((f - 0.55) / 0.45));
    frame(POSES[i], camT, camP);
    frame(POSES[j], tmpT, tmpP);
    camT.lerp(tmpT, k);
    camP.lerp(tmpP, k);
    camP.y += Math.sin(Math.PI * k) * 1.2;
    camIdx = i + k;
  };
  let camIdx = 0;
  const smooth = (x: number) => x * x * (3 - 2 * x);
  const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3);

  /* ---------- Interaction & lifecycle ---------- */
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  if (fine && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

  const resize = () => {
    w = el.clientWidth || 1;
    h = el.clientHeight || 1;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  let visible = false;
  let raf = 0;
  const vis = new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
    if (visible && !raf) {
      timer.update();
      raf = requestAnimationFrame(tick);
    }
  });
  vis.observe(el);

  const timer = new THREE.Timer();
  let shown = getP();
  let elapsed = 0;
  let travel = 0;
  let speed = 0;

  function tick() {
    raf = 0;
    if (!visible) return;
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    elapsed += dt;
    const target = getP();
    shown += (target - shown) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
    const p = shown;
    const L = (i: number) => clamp((p - i) / 0.55); // each step's story beat

    // camera
    poseAt(Math.min(p, POSES.length - 1));
    mouse.sx += (mouse.x - mouse.sx) * 0.05;
    mouse.sy += (mouse.y - mouse.sy) * 0.05;
    camera.position.copy(camP);
    camera.position.x += mouse.sx * 0.6;
    camera.position.y -= mouse.sy * 0.35;
    camera.lookAt(camT);
    sun.position.copy(camT).add(V3(-6, 12, 7));
    sun.target.position.copy(camT);

    // route + packet
    const u = routeU(p);
    lit.geometry.setDrawRange(0, Math.floor(u * TUBE) * 6 * 6);
    route.getPointAt(Math.max(0.0001, u), packet.position);
    packet.position.y = 0.14 + Math.sin(elapsed * 4) * 0.03;
    packetLight.position.copy(packet.position).setY(0.5);

    // 01 enquiry
    const l0 = L(0);
    env.visible = l0 < 0.97;
    if (l0 < 0.04) env.position.copy(envFrom).setY(envFrom.y + Math.sin(elapsed * 2.4) * 0.08);
    else {
      env.position.lerpVectors(envFrom, envTo, smooth(l0));
      env.position.y += Math.sin(Math.PI * l0) * 1.3;
    }
    env.rotation.y = Math.sin(elapsed * 1.5) * 0.25;
    hexMark.rotation.y = elapsed * 0.6;
    const arrived = l0 >= 0.97;
    M.cyan.emissiveIntensity = 0.5;
    pulses.forEach((r, k) => {
      const ph = (elapsed * 0.7 + k * 0.5) % 1;
      r.scale.setScalar(1 + ph * 0.9);
      (r.material as InstanceType<Three["MeshBasicMaterial"]>).opacity = arrived && p < 1.6 ? (1 - ph) * 0.55 : 0;
    });

    // 02 advice
    const l1 = L(1);
    const sweep = clamp(l1 / 0.6);
    beam.visible = beamWide.visible = l1 > 0.01 && l1 < 0.62;
    beam.position.x = beamWide.position.x = 7.8 + sweep * 6.4;
    const pick = ease((l1 - 0.55) / 0.35);
    optB.position.y = 0.3 + pick * 0.28;
    optB.rotation.y = pick * Math.sin(elapsed * 0.8) * 0.25;
    optA.scale.setScalar(1 - pick * 0.07);
    optC.scale.setScalar(1 - pick * 0.07);
    (rings[1].material as InstanceType<Three["MeshBasicMaterial"]>).opacity = 0.14 + pick * 0.8;
    (rings[0].material as InstanceType<Three["MeshBasicMaterial"]>).opacity = 0.14 * (1 - pick);
    (rings[2].material as InstanceType<Three["MeshBasicMaterial"]>).opacity = 0.14 * (1 - pick);
    checkB.scale.setScalar(Math.max(0.001, ease((l1 - 0.7) / 0.25) * 0.55));
    checkB.position.y = 2.35 + Math.sin(elapsed * 2) * 0.05;

    // 03 delivery
    const l2 = L(2);
    const sail = ease(l2 / 0.42);
    ship.position.x = 13.5 + (SHIP_DOCK - 13.5) * sail;
    ship.position.y = Math.sin(elapsed * 1.6) * 0.03;
    ship.rotation.z = Math.sin(elapsed * 1.1) * 0.012;
    shipLabel.position.set(ship.position.x - 0.6, 1.95, -1.9);
    const lift = clamp((l2 - 0.45) / 0.3);
    const drive = ease((l2 - 0.78) / 0.22);
    const shipCargo = V3(ship.position.x + 0.6, 0.8 + ship.position.y, -2.3);
    const truckX = CRANE_X - 0.1 + drive * (28.6 - (CRANE_X - 0.1));
    truck.position.x = truckX;
    const onTruck = V3(truckX - 0.25, 0.72, 2.0);
    const l3 = L(3);
    cargo.visible = l3 < 0.06;
    if (lift <= 0) cargo.position.copy(shipCargo);
    else if (lift < 1) {
      const s = smooth(lift);
      cargo.position.set(CRANE_X, 0, -2.3 + (2.0 + 2.3) * s);
      cargo.position.y = 0.8 + Math.sin(Math.PI * s) * 1.5 + (0.72 - 0.8) * s;
    } else cargo.position.copy(onTruck);
    const trolleyZ = lift <= 0 ? -2.3 : lift < 1 ? cargo.position.z : 2.0;
    trolley.position.z = trolleyZ;
    const cableLen = Math.max(0.05, 2.82 - (cargo.position.y + 0.25));
    cable.scale.y = cableLen;
    cable.position.set(0, 2.82 - cableLen / 2, trolleyZ);
    cable.visible = lift > 0 && lift < 1;
    if (lift <= 0 || lift >= 1) {
      trolley.position.z = lift >= 1 ? 2.0 : -2.3;
    }

    // 04 installation & start-up
    const open = ease((l3 - 0.12) / 0.3);
    crate.visible = l3 < 0.62;
    crateTop.position.set(0, CH + open * 0.9, -open * 1.3);
    crateTop.rotation.x = -open * 0.35;
    crateTop.visible = open < 0.97;
    const fall = ease((l3 - 0.22) / 0.25) * (Math.PI / 2);
    crateFront.rotation.x = fall;
    crateBack.rotation.x = -fall;
    crateLeft.rotation.z = fall;
    crateRight.rotation.z = -fall;
    const crew = ease((l3 - 0.25) / 0.2);
    eng1.scale.setScalar(Math.max(0.001, crew));
    eng2.scale.setScalar(Math.max(0.001, crew));
    clientP.visible = p > 2.9;
    parts.forEach((g, k) => {
      const a = (l3 - (0.45 + k * 0.06)) / 0.14;
      g.visible = a > 0;
      g.position.y = (1 - ease(a)) * 2.2;
    });
    const l4 = L(4);
    const running = p >= 4 ? 1 : clamp((l3 - 0.82) / 0.18);
    speed += (running * 0.5 - speed) * (1 - Math.exp(-dt * 2.5));
    travel += speed * dt;
    for (let k = 0; k < N; k++) {
      const it = items[k];
      const x = P_START + ((k * PITCH + travel) % LOOP);
      const on = running > 0.02;
      const wrapped = x > 0.3;
      it.bar.visible = on && !wrapped;
      it.pk.visible = on && wrapped;
      it.bar.position.set(x, 0.835, 0);
      it.pk.position.set(x, 0.845, 0);
    }
    reel.rotation.y += speed * dt * 2;
    const isOn = running > 0.5;
    M.green.emissiveIntensity = isOn ? 1.3 + Math.sin(elapsed * 3) * 0.3 : 0.05;
    M.amber.emissiveIntensity = !isOn && l3 > 0.6 ? 1.2 : 0.05;
    drawScreen(l4 > 0.7 ? "ok" : isOn ? "run" : "idle");
    eng1.rotation.y = Math.PI + Math.sin(elapsed * 0.9) * 0.15;

    // 05 aftersales
    const vanIn = ease(l4 / 0.4);
    van.position.x = 46 - vanIn * (46 - 38.3);
    vanLabel.position.set(van.position.x, 1.9, 2.0);
    const walk = clamp((l4 - 0.4) / 0.28);
    tech.visible = l4 > 0.4;
    tech.position.set(37.6 + (FX + 1.9 - 37.6) * smooth(walk), Math.abs(Math.sin(walk * Math.PI * 6)) * 0.03 * (walk < 1 ? 1 : 0), 1.6 + (0.2 - 1.6) * smooth(walk));
    tech.rotation.y = walk < 1 ? -Math.PI / 2 - 0.5 : Math.PI;
    spare.visible = l4 > 0.42;
    const fly = smooth(clamp((l4 - 0.42) / 0.28));
    spare.position.set(38.2 + (FX + 1.55 - 38.2) * fly, 1.0 + Math.sin(Math.PI * fly) * 1.2 + fly * 0.9, 1.9 + (-0.4 - 1.9) * fly);
    spare.rotation.y = elapsed * 1.5;
    spareRing.lookAt(camera.position);
    checkM.scale.setScalar(Math.max(0.001, ease((l4 - 0.68) / 0.2) * 0.6));
    checkM.position.y = 2.45 + Math.sin(elapsed * 2) * 0.05;

    for (const { s, steps } of labels) {
      const d = Math.min(...steps.map((i) => Math.abs(camIdx - i)));
      (s.material as InstanceType<Three["SpriteMaterial"]>).opacity = clamp(1 - d * 1.8);
      s.visible = d < 0.6;
    }

    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    vis.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    disposables.forEach((d) => d.dispose());
    envRT.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

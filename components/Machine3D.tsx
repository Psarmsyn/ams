"use client";
// Interactive 3D horizontal flow wrapper, built in code with Three.js (no model files).
// It is an illustrative model of the type of Syntegon packaging machine AMS Africa installs and
// services, not a replica of a specific product. Three.js loads only when the section is near the
// viewport; the render loop runs only while it is on screen.
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, isFinePointer } from "@/lib/motion";

type V3 = [number, number, number];
type Station = { id: string; title: string; text: string; support: string; pos: V3 };

export const STATIONS: Station[] = [
  {
    id: "infeed",
    title: "Infeed chain",
    text: "Lugs on the infeed chain push each product forward at the machine's exact pitch, so every bar meets the film in step.",
    support: "Chain and lug inspection, format parts for new product sizes.",
    pos: [-2.1, 1.02, 0.1],
  },
  {
    id: "reel",
    title: "Film reel & unwind",
    text: "Printed film leaves the reel under controlled tension, and a print-mark sensor keeps the artwork centred on every pack.",
    support: "Film-tracking set-up and sensor calibration.",
    pos: [0.2, 2.3, 0.1],
  },
  {
    id: "forming",
    title: "Forming box",
    text: "Folds the flat film into a tube around the product stream. Swap the forming box and the same machine runs a new pack size.",
    support: "Format parts and changeover training.",
    pos: [-0.62, 1.12, 0.1],
  },
  {
    id: "fin",
    title: "Fin-seal wheels",
    text: "Heated wheels press the two film edges together to make the long seal that runs along the back of the pack.",
    support: "Temperature and pressure profiling for each film.",
    pos: [0.6, 1.0, 0.22],
  },
  {
    id: "jaws",
    title: "Rotary cross-seal jaws",
    text: "Heated jaws close in the gap between products: they seal one pack, cut it free and start the next in a single turn.",
    support: "Original jaw sets, knives and heating elements.",
    pos: [1.45, 1.02, 0.1],
  },
  {
    id: "hmi",
    title: "Operator panel",
    text: "Recipes, format changes, film registration and fault diagnostics, all from one touchscreen.",
    support: "Operator training and remote support.",
    pos: [-1.75, 1.72, 0.42],
  },
  {
    id: "discharge",
    title: "Discharge",
    text: "Sealed packs leave on the discharge belt for checkweighing, case packing and palletising.",
    support: "End-of-line integration with FlexLink, Yamato and Statec Binder.",
    pos: [2.55, 1.02, 0.1],
  },
];

type Api = { focus: (i: number | null) => void; setRunning: (r: boolean) => void; reset: () => void; setActive: (a: boolean) => void };
type Three = typeof import("three");
type Orbit = typeof import("three/addons/controls/OrbitControls.js").OrbitControls;
type Room = typeof import("three/addons/environments/RoomEnvironment.js").RoomEnvironment;
type RBox = typeof import("three/addons/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry;

// mode "backdrop": a non-interactive, slowly drifting background (used in the home hero slider).
// It loads the first time `active` is true and renders only while `active`.
export default function Machine3D({ mode = "full", active = true }: { mode?: "full" | "backdrop"; active?: boolean }) {
  const backdrop = mode === "backdrop";
  const host = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const api = useRef<Api | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [running, setRunning] = useState(true);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");
  const [fine, setFine] = useState(true);

  // Decide when to load: near the viewport (full) or on first activation (backdrop)
  useEffect(() => {
    if (backdrop) {
      if (active) setGo(true);
      return;
    }
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          setGo(true);
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [backdrop, active]);

  useEffect(() => {
    const el = host.current;
    if (!go || !el) return;
    setFine(isFinePointer());
    if (prefersReducedMotion()) setRunning(false);
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void start();

    async function start() {
      try {
        const [THREE, oc, re, rb] = await Promise.all([
          import("three"),
          import("three/addons/controls/OrbitControls.js"),
          import("three/addons/environments/RoomEnvironment.js"),
          import("three/addons/geometries/RoundedBoxGeometry.js"),
        ]);
        if (disposed || !el) return;
        cleanup = mount(THREE, oc.OrbitControls, re.RoomEnvironment, rb.RoundedBoxGeometry, el, pins.current, api, backdrop);
        setState("ready");
      } catch (err) {
        console.warn("3D model unavailable", err);
        setState("failed");
      }
    }
    return () => {
      disposed = true;
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);

  useEffect(() => {
    api.current?.setRunning(running);
  }, [running, state]);

  useEffect(() => {
    api.current?.setActive(active);
  }, [active, state]);

  const select = (i: number) => {
    const next = sel === i ? null : i;
    setSel(next);
    api.current?.focus(next);
  };
  const reset = () => {
    setSel(null);
    api.current?.reset();
  };
  const s = sel === null ? null : STATIONS[sel];
  if (backdrop)
    return (
      <div className={`m3d-backdrop is-${state}`} ref={host} aria-hidden>
        {state === "failed" && <img src="/images/oem/sy-hfx-poster.webp" alt="" />}
      </div>
    );

  return (
    <div className={`m3d is-${state}`}>
      <div className="m3d-frame">
      <div className="m3d-stage" ref={host}>
        {state === "idle" && (
          <div className="m3d-loading mono" aria-live="polite">
            <i aria-hidden /> Loading 3D model
          </div>
        )}
        {state === "failed" && (
          <div className="m3d-fallback">
            <img src="/images/oem/sy-hfx-poster.webp" alt="Syntegon HFX horizontal flow wrapper" loading="lazy" />
          </div>
        )}
        {state === "ready" &&
          STATIONS.map((st, i) => (
            <button
              key={st.id}
              type="button"
              className="m3d-pin"
              ref={(b) => {
                pins.current[i] = b;
              }}
              aria-pressed={sel === i}
              aria-label={`${i + 1}. ${st.title}`}
              onClick={() => select(i)}
            >
              <span>{i + 1}</span>
              <em>{st.title}</em>
            </button>
          ))}

        {state === "ready" && (
          <div className="m3d-ui">
            <p className="mono m3d-hint">{fine ? "Drag to rotate · pick a station" : "Tap a station to look closer"}</p>
            <div className="m3d-actions">
              <button type="button" className="m3d-btn" onClick={() => setRunning((r) => !r)} aria-pressed={!running}>
                <i className={running ? "pause" : "play"} aria-hidden />
                {running ? "Pause line" : "Run line"}
              </button>
              <button type="button" className="m3d-btn" onClick={reset}>
                Reset view
              </button>
            </div>
          </div>
        )}

      </div>
        {s && (
          <div className="m3d-card" aria-live="polite">
            <p className="mono m3d-card-n">
              Station {String((sel ?? 0) + 1).padStart(2, "0")} / {String(STATIONS.length).padStart(2, "0")}
            </p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <p className="m3d-support">
              <b>How we support it</b>
              {s.support}
            </p>
            <button type="button" className="m3d-close" onClick={reset} aria-label="Close station details">
              ×
            </button>
          </div>
        )}
      </div>

      <ol className="m3d-rail" aria-label="Machine stations">
        {STATIONS.map((st, i) => (
          <li key={st.id}>
            <button type="button" aria-pressed={sel === i} onClick={() => select(i)} disabled={state !== "ready"}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {st.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function mount(
  THREE: Three,
  OrbitControls: Orbit,
  RoomEnvironment: Room,
  RoundedBoxGeometry: RBox,
  el: HTMLDivElement,
  pins: (HTMLButtonElement | null)[],
  apiRef: { current: Api | null },
  backdrop = false,
) {
  const reduced = prefersReducedMotion();
  const fine = isFinePointer();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.className = "m3d-canvas";
  canvas.setAttribute("aria-hidden", "true");
  el.prepend(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  // Backdrop framing keeps the machine clear of the slide copy (left/bottom)
  const targetFor = (aspect: number) =>
    !backdrop
      ? new THREE.Vector3(-0.05, 1.1, 0)
      : aspect < 1.1
        ? new THREE.Vector3(0.2, 0.15, 0)
        : new THREE.Vector3(-2.3, 0.75, 0);
  const homeOffset = (aspect: number) =>
    backdrop
      ? aspect < 1.1
        ? new THREE.Vector3(6.6, 4.6, 7.4)
        : new THREE.Vector3(4.6, 2.5, 10.8)
      : aspect < 1.1
        ? new THREE.Vector3(6.2, 3.9, 6.4)
        : aspect < 1.5
          ? new THREE.Vector3(5.6, 3.0, 9.6)
          : new THREE.Vector3(5.0, 2.8, 10.0);
  const TARGET = targetFor(el.clientWidth / Math.max(1, el.clientHeight));
  const home = new THREE.Vector3().copy(TARGET).add(homeOffset(el.clientWidth / Math.max(1, el.clientHeight)));
  const introFrom = new THREE.Vector3(-7.5, 4.2, 5.2);
  camera.position.copy(reduced ? home : introFrom);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(TARGET);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.55;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.42;
  controls.minAzimuthAngle = -1.3;
  controls.maxAzimuthAngle = 1.3;
  controls.enabled = false;
  if (!fine) canvas.style.touchAction = "pan-y";

  // State
  let travel = 0;
  let speed = 0;
  let running = !reduced;
  let intro = reduced ? 1 : 0;
  let focusing = false;
  const focusCam = new THREE.Vector3().copy(home);
  const focusLook = new THREE.Vector3().copy(TARGET);
  let activeIdx: number | null = null;
  let visible = true;
  let w = 1;
  let h = 1;
  let elapsed = 0;
  const v = new THREE.Vector3();
  const stationVecs = STATIONS.map((s) => new THREE.Vector3(...s.pos));
  const swayBase = new THREE.Vector3();

  // Lights
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1d2a35, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 2.3);
  sun.position.set(3, 7, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.left = -5;
  sc.right = 5;
  sc.top = 4;
  sc.bottom = -4;
  sc.near = 1;
  sc.far = 20;
  sun.shadow.bias = -0.0005;
  sun.shadow.radius = 4;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x8fd6ff, 1.1);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  // Floor: soft shadow catcher plus a blueprint grid
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.4 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(16, 32, 0x19a7e0, 0x22323e);
  const gm = grid.material as import("three").Material;
  gm.transparent = true;
  gm.opacity = 0.35;
  grid.position.y = 0.001;
  scene.add(grid);

  const M = {
    white: new THREE.MeshStandardMaterial({ color: 0xeef1f4, roughness: 0.42, metalness: 0.05 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xc9d0d6, roughness: 0.26, metalness: 0.92 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a323a, roughness: 0.6, metalness: 0.3 }),
    belt: new THREE.MeshStandardMaterial({ color: 0x161b20, roughness: 0.9 }),
    cyan: new THREE.MeshStandardMaterial({ color: 0x19a7e0, roughness: 0.35, metalness: 0.2, emissive: 0x0b5d82, emissiveIntensity: 0.6 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }),
    film: new THREE.MeshPhysicalMaterial({ color: 0xbfe6f7, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
    roll: new THREE.MeshStandardMaterial({ color: 0xd3ecf8, roughness: 0.22, metalness: 0.55 }),
    bar: new THREE.MeshStandardMaterial({ color: 0x6b3b22, roughness: 0.55 }),
    pack: new THREE.MeshStandardMaterial({ color: 0x19a7e0, roughness: 0.22, metalness: 0.55 }),
    band: new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.4, metalness: 0.1 }),
    crimp: new THREE.MeshStandardMaterial({ color: 0xd6e4ea, roughness: 0.3, metalness: 0.6 }),
    green: new THREE.MeshStandardMaterial({ color: 0x1f9d55, emissive: 0x22c55e, emissiveIntensity: 1.5 }),
    amber: new THREE.MeshStandardMaterial({ color: 0x9a6a12, emissive: 0xf59e0b, emissiveIntensity: 0.1 }),
    red: new THREE.MeshStandardMaterial({ color: 0x7a1d1d, emissive: 0xef4444, emissiveIntensity: 0.05 }),
  };

  const root = new THREE.Group();
  scene.add(root);
  type Obj = import("three").Object3D;
  type Mat = import("three").Material;
  const add = (m: import("three").Mesh, x: number, y: number, z: number, parent: Obj = root) => {
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, mat: Mat, x: number, y: number, z: number, parent: Obj = root) =>
    add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z, parent);
  const rbox = (w: number, h: number, d: number, r: number, mat: Mat, x: number, y: number, z: number, parent: Obj = root) =>
    add(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat), x, y, z, parent);
  const cyl = (r: number, h: number, mat: Mat, x: number, y: number, z: number, axis: "x" | "y" | "z" = "y", parent: Obj = root) => {
    const m = add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40), mat), x, y, z, parent);
    if (axis === "z") m.rotation.x = Math.PI / 2;
    if (axis === "x") m.rotation.z = Math.PI / 2;
    return m;
  };

  // Base cabinet
  rbox(6.6, 0.78, 0.8, 0.04, M.white, 0, 0.51, -0.05);
  box(6.5, 0.1, 0.72, M.dark, 0, 0.12, -0.05);
  for (const x of [-3.05, -1.0, 1.0, 3.05]) for (const z of [-0.35, 0.25]) cyl(0.05, 0.08, M.steel, x, 0.04, z);
  for (const x of [-2.2, -1.1, 0, 1.1, 2.2]) box(0.008, 0.6, 0.004, M.dark, x, 0.52, 0.352);
  for (const x of [-2.75, -1.65, -0.55, 0.55, 1.65, 2.75]) box(0.14, 0.022, 0.03, M.steel, x, 0.72, 0.365);
  box(6.6, 0.025, 0.01, M.cyan, 0, 0.865, 0.352);
  // Deck, split around the lower jaw rotor
  box(4.62, 0.04, 0.86, M.steel, -1.04, 0.92, -0.05);
  box(1.7, 0.04, 0.86, M.steel, 2.5, 0.92, -0.05);

  // Infeed chain channel and rails
  box(2.8, 0.03, 0.12, M.dark, -1.95, 0.955, 0.1);
  box(2.8, 0.05, 0.012, M.steel, -1.95, 0.99, 0.03);
  box(2.8, 0.05, 0.012, M.steel, -1.95, 0.99, 0.17);
  // Discharge belt with end rollers
  box(1.6, 0.04, 0.3, M.belt, 2.5, 0.96, 0.1);
  cyl(0.025, 0.32, M.steel, 1.7, 0.96, 0.1, "z");
  cyl(0.025, 0.32, M.steel, 3.3, 0.96, 0.1, "z");
  // Bridge plate between film tube and discharge
  box(0.2, 0.02, 0.22, M.steel, 1.62, 0.965, 0.1);

  // Back wall (cantilever design: drives sit behind it)
  rbox(3.0, 0.9, 0.14, 0.03, M.white, 0.55, 1.37, -0.42);
  box(3.0, 0.02, 0.01, M.cyan, 0.55, 1.05, -0.348);

  // Film reel on its mast
  box(0.12, 0.55, 0.12, M.steel, 0.2, 2.05, -0.42);
  cyl(0.03, 0.72, M.steel, 0.2, 2.3, -0.1, "z");
  const reel = new THREE.Group();
  reel.position.set(0.2, 2.3, 0.1);
  root.add(reel);
  cyl(0.36, 0.3, M.roll, 0, 0, 0, "z", reel);
  cyl(0.1, 0.32, M.dark, 0, 0, 0, "z", reel);
  for (let i = 0; i < 3; i++) {
    const spoke = box(0.52, 0.025, 0.012, M.cyan, 0, 0, 0.162, reel);
    spoke.rotation.z = (i * Math.PI) / 3;
  }
  // Dancer roller and film web down to the forming box
  cyl(0.035, 0.34, M.steel, -0.32, 1.62, 0.1, "z");
  const web = (x1: number, y1: number, x2: number, y2: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const g = new THREE.PlaneGeometry(len, 0.28);
    g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, M.film);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0.1);
    m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
    root.add(m);
  };
  web(-0.12, 2.12, -0.34, 1.6);
  web(-0.34, 1.6, -0.62, 1.16);

  // Forming box
  box(0.42, 0.18, 0.3, M.steel, -0.62, 1.05, 0.1);
  const shoulder = box(0.32, 0.012, 0.34, M.steel, -0.8, 1.19, 0.1);
  shoulder.rotation.z = 0.55;

  // Film tube running from the forming box to the jaws
  const tube = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.12, 0.17), M.film);
  tube.position.set(0.43, 1.01, 0.1);
  root.add(tube);

  // Fin-seal wheels
  const finA = cyl(0.055, 0.035, M.steel, 0.6, 0.99, 0.2, "y");
  const finB = cyl(0.055, 0.035, M.steel, 0.6, 0.99, 0.25, "y");
  box(0.16, 0.08, 0.1, M.dark, 0.6, 1.07, 0.23);

  // Rotary cross-seal jaws, mounted from the back wall
  const JAW_X = 1.45;
  const R = 0.16;
  const rotor = (y: number) => {
    const g = new THREE.Group();
    g.position.set(JAW_X, y, 0);
    root.add(g);
    cyl(0.1, 0.48, M.steel, 0, 0, -0.02, "z", g);
    box(0.07, 0.05, 0.4, M.steel, 0, -R, 0.06, g);
    box(0.07, 0.05, 0.4, M.steel, 0, R, 0.06, g);
    box(0.075, 0.012, 0.41, M.cyan, 0, -R - 0.03, 0.06, g);
    box(0.075, 0.012, 0.41, M.cyan, 0, R + 0.03, 0.06, g);
    return g;
  };
  const jawTop = rotor(1.22);
  const jawBottom = rotor(0.8);
  box(0.36, 0.7, 0.06, M.white, JAW_X, 1.08, -0.3);

  // Guard hood
  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.56, 0.5), M.glass);
  hood.position.set(0.42, 1.24, 0.12);
  root.add(hood);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(hood.geometry), new THREE.LineBasicMaterial({ color: 0x9aa7b1, transparent: true, opacity: 0.7 }));
  edges.position.copy(hood.position);
  root.add(edges);

  // Operator panel on a swing arm, with a drawn touchscreen
  cyl(0.03, 0.95, M.steel, -1.75, 1.36, -0.35);
  box(0.05, 0.05, 0.8, M.steel, -1.75, 1.82, 0.02);
  const panel = new THREE.Group();
  panel.position.set(-1.75, 1.72, 0.42);
  panel.rotation.set(-0.2, 0.35, 0);
  root.add(panel);
  rbox(0.52, 0.38, 0.05, 0.015, M.dark, 0, 0, 0, panel);
  const screenTex = new THREE.CanvasTexture(drawScreen());
  screenTex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.32), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.position.z = 0.027;
  panel.add(screen);

  // Signal tower
  const tower = new THREE.Group();
  tower.position.set(1.9, 1.82, -0.42);
  root.add(tower);
  cyl(0.02, 0.12, M.steel, 0, 0.06, 0, "y", tower);
  cyl(0.045, 0.07, M.red, 0, 0.16, 0, "y", tower);
  cyl(0.045, 0.07, M.amber, 0, 0.235, 0, "y", tower);
  cyl(0.045, 0.07, M.green, 0, 0.31, 0, "y", tower);
  cyl(0.045, 0.02, M.white, 0, 0.355, 0, "y", tower);

  // Products: bare bars on the infeed, wrapped packs after the jaws
  const PITCH = 0.44;
  const START = -3.3;
  const N = 15;
  const LOOP = N * PITCH;
  const gBar = new THREE.BoxGeometry(0.3, 0.06, 0.1);
  const gPack = new THREE.BoxGeometry(0.34, 0.075, 0.12);
  const gBand = new THREE.BoxGeometry(0.11, 0.077, 0.122);
  const gCrimp = new THREE.BoxGeometry(0.04, 0.012, 0.13);
  const gLug = new THREE.BoxGeometry(0.02, 0.05, 0.04);
  type Item = { g: Obj; bar: Obj; pack: Obj; lug: Obj };
  const items: Item[] = [];
  for (let k = 0; k < N; k++) {
    const g = new THREE.Group();
    g.position.set(0, 1.01, 0.1);
    root.add(g);
    const bar = new THREE.Mesh(gBar, M.bar);
    bar.castShadow = true;
    g.add(bar);
    const pack = new THREE.Group();
    g.add(pack);
    for (const [geo, mat, x] of [
      [gPack, M.pack, 0],
      [gBand, M.band, -0.06],
      [gCrimp, M.crimp, -0.19],
      [gCrimp, M.crimp, 0.19],
    ] as const) {
      const m = new THREE.Mesh(geo, mat);
      m.position.x = x;
      m.castShadow = true;
      pack.add(m);
    }
    const lug = new THREE.Mesh(gLug, M.steel);
    lug.position.set(0, 0.985, 0.1);
    root.add(lug);
    items.push({ g, bar, pack, lug });
  }

  controls.addEventListener("start", () => {
    focusing = false;
  });

  const resize = () => {
    w = el.clientWidth || 1;
    h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 1.1 ? 36 : aspect < 1.5 ? 32 : 28;
    camera.updateProjectionMatrix();
    TARGET.copy(targetFor(aspect));
    home.copy(TARGET).add(homeOffset(aspect));
    if (intro < 1) controls.target.copy(TARGET);
    if (intro >= 1 && activeIdx === null) {
      focusCam.copy(home);
      focusLook.copy(TARGET);
      focusing = true;
    }
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  const vis = new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
    if (visible && !raf) raf = requestAnimationFrame(tick);
  });
  vis.observe(el);

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const timer = new THREE.Timer();
  let raf = 0;
  let slideActive = true;

  function tick() {
    raf = 0;
    if (!visible || !slideActive) return;
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    elapsed += dt;

    // Intro fly-in
    if (intro < 1) {
      intro = Math.min(1, intro + dt / 2.4);
      camera.position.lerpVectors(introFrom, home, ease(intro));
      if (intro >= 1) controls.enabled = fine && !backdrop;
    } else if (focusing) {
      const k = 1 - Math.exp(-dt * 3.2);
      camera.position.lerp(focusCam, k);
      controls.target.lerp(focusLook, k);
      if (camera.position.distanceTo(focusCam) < 0.01) focusing = false;
    } else if ((backdrop || !fine) && activeIdx === null && !reduced) {
      // Touch screens and the hero backdrop: a slow sway instead of drag-to-rotate
      const amp = backdrop ? 0.34 : 0.22;
      const f = backdrop ? 0.16 : 0.25;
      swayBase.copy(home).sub(TARGET).applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(elapsed * f) * amp);
      camera.position.copy(TARGET).add(swayBase);
    }
    controls.update();

    // Line motion
    speed += ((running ? 0.55 : 0) - speed) * (1 - Math.exp(-dt * 2.5));
    travel += speed * dt;
    for (let k = 0; k < N; k++) {
      const it = items[k];
      const x = START + ((((k * PITCH + travel) % LOOP) + LOOP) % LOOP);
      it.g.position.x = x;
      it.g.visible = x > START + 0.02 && x < 3.28;
      const wrapped = x > JAW_X;
      it.bar.visible = !wrapped;
      it.pack.visible = wrapped;
      it.lug.position.x = x - 0.18;
      it.lug.visible = x < -0.62 && x > START + 0.2;
    }
    const u = (travel - (JAW_X - START - PITCH / 2)) / PITCH;
    jawTop.rotation.z = Math.PI * u;
    jawBottom.rotation.z = -Math.PI * u;
    finA.rotation.y += (speed * dt) / 0.055;
    finB.rotation.y -= (speed * dt) / 0.055;
    reel.rotation.z += (speed * dt) / 0.36;
    const on = speed > 0.05;
    M.green.emissiveIntensity = on ? 1.2 + Math.sin(elapsed * 3) * 0.3 : 0.08;
    M.amber.emissiveIntensity = on ? 0.06 : 1.4;

    renderer.render(scene, camera);

    // Hotspot pins follow their stations
    for (let i = 0; i < pins.length; i++) {
      const pin = pins[i];
      if (!pin) continue;
      v.copy(stationVecs[i]).project(camera);
      const px = ((v.x + 1) / 2) * w;
      const py = ((1 - v.y) / 2) * h;
      const out = v.z > 1 || px < 18 || px > w - 18 || py < 64 || py > h - 18 || intro < 0.85;
      pin.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      pin.style.opacity = out ? "0" : "1";
      pin.style.pointerEvents = out ? "none" : "auto";
    }

    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  apiRef.current = {
    focus(i) {
      activeIdx = i;
      if (i === null) {
        focusCam.copy(home);
        focusLook.copy(TARGET);
      } else {
        const p = stationVecs[i];
        const off = w / h < 1.1 ? new THREE.Vector3(1.9, 1.3, 3.9) : new THREE.Vector3(1.7, 0.95, 3.6);
        // On wide screens the detail card sits bottom-left, so frame the station right of centre
        focusLook.copy(p);
        if (w / h >= 1.1) focusLook.x -= 0.75;
        focusCam.copy(focusLook).add(off);
      }
      intro = 1;
      focusing = true;
    },
    setRunning(r) {
      running = r;
    },
    setActive(a) {
      slideActive = a;
      if (a && visible && !raf) {
        timer.update();
        raf = requestAnimationFrame(tick);
      }
    },
    reset() {
      this.focus(null);
    },
  };

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    vis.disconnect();
    controls.dispose();
    apiRef.current = null;
    scene.traverse((o) => {
      const m = o as import("three").Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as Mat | Mat[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    screenTex.dispose();
    timer.dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

// Touchscreen artwork for the operator panel
function drawScreen() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 356;
  const x = c.getContext("2d");
  if (!x) return c;
  x.fillStyle = "#0b141b";
  x.fillRect(0, 0, 512, 356);
  x.fillStyle = "#19a7e0";
  x.fillRect(0, 0, 512, 44);
  x.fillStyle = "#ffffff";
  x.font = "600 22px Arial";
  x.fillText("FLOW WRAPPER · LINE 1", 18, 30);
  x.fillStyle = "#22c55e";
  x.beginPath();
  x.arc(484, 22, 8, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = "#9aa6ae";
  x.font = "16px Arial";
  x.fillText("Output", 22, 82);
  x.fillText("Seal temp.", 196, 82);
  x.fillText("Film", 370, 82);
  x.fillStyle = "#ffffff";
  x.font = "600 34px Arial";
  x.fillText("RUN", 22, 122);
  x.fillText("OK", 196, 122);
  x.fillText("REG", 370, 122);
  for (let i = 0; i < 18; i++) {
    const bh = 40 + Math.abs(Math.sin(i * 0.9)) * 90;
    x.fillStyle = i === 17 ? "#19a7e0" : "#1f3442";
    x.fillRect(22 + i * 26, 320 - bh, 18, bh);
  }
  x.strokeStyle = "#19a7e0";
  x.lineWidth = 2;
  x.strokeRect(1, 1, 510, 354);
  return c;
}

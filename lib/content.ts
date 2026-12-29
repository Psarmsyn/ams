// Site content. Sources: amsa.com.ng (services, lifecycle, partners, clients), syntegon.com
// (technology families), and partner homepages. Partner facts are kept to what their own sites
// state; see docs/content-sources.md before adding claims.

export type Img = { src: string; mobile?: string; alt: string; credit?: string; contain?: boolean };

const px = (name: string, alt: string, credit: string): Img => ({
  src: `/images/${name}-2000.webp`,
  mobile: `/images/${name}-900.webp`,
  alt,
  credit,
});

const oem = (name: string, alt: string, credit: string, contain = false): Img => ({ src: `/images/oem/${name}.webp`, alt, credit, contain });

// Manufacturer imagery from the OEMs' own websites (see docs/content-sources.md).
// Always shown with a credit; confirm usage permission with each OEM before launch.
export const OEM = {
  syntiso: oem("sy-syntiso", "Syntegon SynTiso gloveless isolator filling line", "Syntegon", true),
  syntisoRobot: oem("sy-syntiso-robot", "Robot arm working inside a Syntegon SynTiso aseptic isolator", "Syntegon"),
  alf5000: oem("sy-alf5000", "Syntegon ALF 5000 vial filling machine in an isolator", "Syntegon", true),
  vialLine: oem("sy-vial-line", "Syntegon vial filling line with Telstar freeze dryer", "Syntegon", true),
  vials: oem("sy-vials", "Vials with green caps moving through a Syntegon filling line", "Syntegon"),
  inspection: oem("sy-inspection", "Vials on a Syntegon inline inspection star wheel", "Syntegon"),
  freezeDryer: oem("sy-freezedryer", "Syntegon filling line connected to a pharmaceutical freeze dryer", "Syntegon", true),
  lyobeta: oem("sy-lyobeta", "Telstar LyoBeta laboratory freeze dryer", "Syntegon · Telstar", true),
  tablets: oem("sy-tablets", "Bilayer and single-layer tablets", "Syntegon", true),
  tpr500: oem("sy-tpr500", "Syntegon TPR 500 rotary tablet press", "Syntegon", true),
  gkf2600: oem("sy-gkf2600", "Syntegon GKF 2600 capsule filling machine", "Syntegon", true),
  capsules: oem("sy-capsules", "Hard capsules and pellets", "Syntegon", true),
  pharmaOperator: oem("sy-pharma-operator", "Operator in cleanroom clothing beside a pharmaceutical line", "Syntegon"),
  cartoner: oem("sy-cartoner", "Syntegon cartoning machine erecting and filling cartons", "Syntegon"),
  cartons: oem("sy-cartons", "Carton styles produced on Syntegon cartoners", "Syntegon", true),
  isolatorOperator: oem("sy-isolator-operator", "Operator at the control panel of an aseptic isolator line", "Syntegon"),
  confectionery: oem("sy-confectionery", "Syntegon confectionery processing and packaging equipment", "Syntegon"),
  candyKitchen: oem("sy-candy-kitchen", "Syntegon candy cooking kitchen", "Syntegon", true),
  hfx: oem("sy-hfx", "Film splicer on a Syntegon HFX horizontal flow wrapper", "Syntegon"),
  hfxPoster: oem("sy-hfx-poster", "Syntegon HFX flow wrapper running a paper multipack", "Syntegon"),
  flowLine: oem("sy-flowline", "Complete Syntegon flow-wrapping and case-packing line", "Syntegon", true),
  svxAgile: oem("sy-svx-agile", "Syntegon SVX Agile vertical form-fill-seal machine", "Syntegon", true),
  svxDuplex: oem("sy-svx-duplex", "Syntegon SVX Duplex vertical bagger", "Syntegon", true),
  nextLine: oem("sy-next-line", "Syntegon neXt automated packaging line", "Syntegon", true),
  technician: oem("sy-technician", "Syntegon service technician beside a packaging line", "Syntegon"),
  parts: oem("sy-parts", "Syntegon service staff discussing a spare part", "Syntegon"),
  training: oem("sy-training", "Syntegon trainer showing machine parts to a group of technicians", "Syntegon"),
  foodOperators: oem("sy-food-operators", "Food plant operators at a Syntegon machine HMI", "Syntegon"),
  bp550: oem("ro-bp550", "Rommelag bottelpack bp 550 blow-fill-seal machine", "Rommelag", true),
  bpRender: oem("ro-bp-render", "Rommelag bottelpack blow-fill-seal machine", "Rommelag", true),
  robotPalletising: oem("fl-robot-palletising", "FlexLink robot palletising cases from a conveyor", "FlexLink"),
  stainlessConveyor: oem("fl-stainless", "FlexLink stainless conveyor carrying juice bottles", "FlexLink"),
  weigherLine: oem("ya-weigher-line", "Yamato multihead weigher on a packaging platform", "Yamato Scale", true),
  gummies: oem("ya-gummies", "Gummy sweets, a typical multihead weighing application", "Yamato Scale", true),
  boilerHall: oem("bi-boiler-hall", "Bosch industrial steam boilers in a reference installation", "Bosch Industrial"),
  boilerHouse: oem("bi-boiler-house", "Two Bosch industrial boilers in a multi-storey boiler house", "Bosch Industrial"),
  boilerFactory: oem("bi-boiler-factory", "Bosch hybrid boiler at the factory before shipping", "Bosch Industrial"),
  barLine: oem("hn-bar-line", "Cereal bars being cut on a Hansella bar line", "Hansella · Rotzinger Group"),
  biscuitLine: oem("hn-biscuit-line", "Biscuits travelling on a food processing conveyor", "Rotzinger Group"),
  extruder: oem("co-extruder", "Coperion STS twin-screw extruder", "Coperion", true),
  bagDump: oem("co-bag-dump", "Coperion K-Tron bag dump station for ingredient feeding", "Coperion", true),
} satisfies Record<string, Img>;

export const IMG = {
  ampoule: px("ampoule-line", "Ampoules being flame-sealed on a pharmaceutical filling line", "Elements Interactive / Pexels"),
  pharmaTeam: px("pharma-team", "Operators in cleanroom gowns inspecting tablets on a production line", "Pexels"),
  bottling: px("bottling-hall", "A beverage bottling hall with stainless conveyors and control cabinets", "Pexels"),
  skid: px("process-skid", "A stainless-steel process skid with control panel in a white production room", "Pexels"),
  chocolate: px("chocolate-coating", "Chocolate pellets turning in a stainless coating pan", "Pexels"),
  bakery: px("bakery-oven", "Dough rolls entering an industrial deck oven", "Pexels"),
  valves: px("reactor-valves", "Stainless reactor head with sight glasses and sanitary clamps", "Pexels"),
  vessel: px("steel-vessel", "Stainless pressure vessel with gauge and sanitary valves", "Pexels"),
  pneumatic: px("pneumatic-detail", "Close-up of a pneumatic press head on a machine frame", "Pexels"),
  fieldParts: { src: "/images/amsa-field-parts-1400.webp", alt: "AMS Africa engineer assembling a rotary feeder during a machine installation" },
  engineer: { src: "/images/engineer-panel-1400.webp", alt: "Engineer in hard hat running diagnostics on a laptop beside a control panel" },
  port: { src: "/images/port-logistics-1400.webp", alt: "Container port with cranes at sunset" },
  biscuit: { src: "/images/biscuit-line-1400.webp", alt: "Biscuits in lanes on a stainless packaging infeed" },
  sweets: { src: "/images/gummy-line-1400.webp", alt: "Hard candies, toffees and jellies" },
} satisfies Record<string, Img>;

export type Tech = { name: string; text: string };
export type Solution = {
  slug: string;
  sector: "Pharma" | "Food" | "Across industries";
  index: string;
  title: string;
  short: string;
  lead: string;
  image: Img;
  video?: string;
  gallery: Img[];
  tech: Tech[];
  partners: string[]; // partner slugs
  products: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "pharma-liquids",
    sector: "Pharma",
    index: "01",
    title: "Sterile liquids & fill-finish",
    short: "Vials, ampoules, cartridges and blow-fill-seal, from formulation to inspection.",
    lead:
      "Aseptic filling leaves no room for improvisation. We bring German fill-finish technology to West African injectables, infusions and eye-drop plants, and keep it validated after start-up.",
    image: OEM.syntisoRobot,
    gallery: [OEM.alf5000, OEM.syntiso, OEM.vialLine, OEM.inspection, OEM.bp550, OEM.freezeDryer, OEM.lyobeta],
    tech: [
      { name: "Vial, ampoule & cartridge filling", text: "Washing, depyrogenation, filling and closing lines for liquid parenterals, from clinical batches to high output." },
      { name: "Blow-fill-seal", text: "Containers formed, filled and sealed in one sterile cycle: the bottelpack process invented by Rommelag." },
      { name: "Isolators & barrier systems", text: "Restricted-access and isolator technology designed around EU GMP Annex 1 contamination control." },
      { name: "Freeze drying", text: "Pharmaceutical lyophilisers with automatic loading for heat-sensitive products." },
      { name: "Visual inspection", text: "Automated particle and container-defect inspection that replaces subjective manual checks." },
      { name: "Pure media & sterilisation", text: "Water-for-injection, pure steam and formulation systems feeding the filling line." },
    ],
    partners: ["syntegon", "rommelag"],
    products: ["Injectables", "IV infusions", "Ophthalmics", "Vaccines", "Respiratory solutions"],
  },
  {
    slug: "pharma-solids",
    sector: "Pharma",
    index: "02",
    title: "Oral solid dosage",
    short: "Granulation, compression, coating and capsule filling for tablets and capsules.",
    lead:
      "Nigeria's generic-medicine makers run some of the hardest-working tablet halls on the continent. We equip them from wet granulation to the checkweigher, with machines built for long shifts and quick changeovers.",
    image: OEM.pharmaOperator,
    gallery: [OEM.tpr500, OEM.gkf2600, OEM.tablets, OEM.capsules],
    tech: [
      { name: "High-shear mixing & granulation", text: "Wet granulation with repeatable end points, discharged straight to drying." },
      { name: "Fluid bed systems", text: "Drying, granulating and pellet coating in one contained process." },
      { name: "Tablet compression", text: "Single and double-sided rotary presses for mono and bilayer tablets." },
      { name: "Tablet coating", text: "Perforated-pan coaters for film and sugar coating with controlled spray." },
      { name: "Capsule filling", text: "Hard-capsule filling for powders, pellets and tablets, with 100% weight control options." },
      { name: "Checkweighing", text: "In-line weight control that rejects out-of-spec capsules and tablets automatically." },
    ],
    partners: ["syntegon", "irm-rimek", "chamunda"],
    products: ["Tablets", "Capsules", "Bilayer tablets", "Sachets", "Nutraceuticals"],
  },
  {
    slug: "pharma-packaging",
    sector: "Pharma",
    index: "03",
    title: "Pharma packaging & labelling",
    short: "Blister, cartoning, labelling and track-and-trace for finished medicines.",
    lead:
      "The last metres of a pharma line decide whether a batch ships. Blister, carton and label have to be right, readable and traceable, at line speed.",
    image: OEM.cartoner,
    gallery: [OEM.cartons, OEM.isolatorOperator, OEM.inspection],
    tech: [
      { name: "Blister packaging", text: "Thermoforming and cold-form blister machines with integrated feeding and inspection." },
      { name: "Cartoning", text: "Intermittent and continuous-motion cartoners with leaflet insertion." },
      { name: "Labelling", text: "Print-and-apply and self-adhesive labelling for bottles, cartons and cases." },
      { name: "Serialisation & coding", text: "Batch, expiry and unique codes with vision verification for traceability." },
      { name: "Stick-pack & sachet", text: "Vertical form-fill-seal for powders and granules in single doses." },
    ],
    partners: ["syntegon", "novexx"],
    products: ["Blisters", "Cartons", "Bottles", "Sachets", "Shipper cases"],
  },
  {
    slug: "food-processing",
    sector: "Food",
    index: "04",
    title: "Food & confectionery processing",
    short: "Candy, bakery, biscuit, cereal and extrusion lines for FMCG producers.",
    lead:
      "From cooking sugar mass to forming a cereal flake, processing is where taste and texture are made. Our partners have built these lines for the world's best-known confectionery brands.",
    image: OEM.barLine,
    gallery: [OEM.confectionery, OEM.candyKitchen, OEM.biscuitLine, OEM.extruder, OEM.bagDump],
    tech: [
      { name: "Confectionery processing", text: "Hard candy, toffee, chewy candy and jelly lines: cooking, cooling, forming and wrapping." },
      { name: "Bakery processing", text: "Dough handling, forming and baking equipment for bread and buns at industrial scale." },
      { name: "Biscuit processing", text: "Forming, baking and handling for biscuits, cookies and crackers, gently delivered to packaging." },
      { name: "Cereal processing", text: "Cooking, flaking and toasting for breakfast cereals and snacks." },
      { name: "Extrusion & bulk handling", text: "Extruders, feeders and pneumatic conveying for snacks, cereals and pet food." },
    ],
    partners: ["hansella", "syntegon", "coperion"],
    products: ["Hard candy", "Toffee", "Bread", "Biscuits", "Cereals", "Snacks"],
  },
  {
    slug: "food-packaging",
    sector: "Food",
    index: "05",
    title: "Food & non-food packaging",
    short: "Flow wrapping, form-fill-seal, weighing, cartoning and case packing.",
    lead:
      "Biscuits, noodles, seasoning cubes, detergent, sugar: whatever leaves the plant, it leaves in a pack. We match the right primary and secondary packaging to the product and the speed.",
    image: OEM.hfxPoster,
    gallery: [OEM.hfx, OEM.flowLine, OEM.svxAgile, OEM.svxDuplex, OEM.nextLine, OEM.weigherLine, OEM.gummies],
    video: "/media/syntegon-hfx-loop.mp4",
    tech: [
      { name: "Horizontal flow wrapping", text: "High-speed flow wrappers and feeding systems for bars, biscuits and confectionery." },
      { name: "Vertical form-fill-seal", text: "VFFS bagmakers for snacks, powders, grains and frozen products, including paper-based films." },
      { name: "Multihead weighing", text: "Combination weighers that cut giveaway on snacks, sweets and granular products." },
      { name: "Cartoning & case packing", text: "Top-load and side-load cartoners and case packers for secondary packaging." },
      { name: "Robotic pick-and-place", text: "Vision-guided robots that load unwrapped products into trays and flow wrappers." },
      { name: "Aseptic cup filling", text: "Syntegon TFA thermoform-fill-seal machines that form, fill and seal cups for fruit yoghurt, puddings, baby food, UHT products, coffee creamers, sauces and soups." },
    ],
    partners: ["syntegon", "yamato", "akyurek"],
    products: ["Biscuits", "Noodles", "Bouillon", "Snacks", "Detergents", "Sugar & flour"],
  },
  {
    slug: "end-of-line",
    sector: "Across industries",
    index: "06",
    title: "End of line & distribution",
    short: "Bagging, palletising, conveying and stretch hooding for finished goods.",
    lead:
      "Flour, sugar, salt, fertiliser and resin move in tonnes. Automating the bag and the pallet removes the bottleneck at the end of the line and the strain on the people who used to lift it.",
    image: OEM.robotPalletising,
    gallery: [OEM.stainlessConveyor, OEM.robotPalletising],
    tech: [
      { name: "Bagging", text: "Open-mouth and valve-bag filling for free-flowing and difficult powders and granules." },
      { name: "Palletising", text: "High-level, low-level and robotic palletisers for bags, cases and bundles." },
      { name: "Stretch hooding & wrapping", text: "Load securing that protects pallets on long road journeys." },
      { name: "Conveying & production flow", text: "Modular plastic-chain, aluminium and stainless conveyors that link machines into one line." },
      { name: "Filling & capping", text: "Liquid filling, capping and labelling monoblocks for beverages, edible oils and personal care." },
    ],
    partners: ["statec-binder", "flexlink"],
    products: ["25–50 kg bags", "Bulk bags", "Cases", "Bottles", "Pallets"],
  },
  {
    slug: "utilities",
    sector: "Across industries",
    index: "07",
    title: "Plant utilities",
    short: "Industrial steam boilers and pumping systems that keep a factory running.",
    lead:
      "No steam, no production. Utilities are the quiet half of every plant, and the first thing auditors and insurers look at. We supply and service the boilers and pumps behind processing lines.",
    image: IMG.valves,
    gallery: [OEM.boilerHall, OEM.boilerHouse, OEM.boilerFactory],
    tech: [
      { name: "Steam boilers", text: "Shell steam boilers, including electric versions, for process heat, CIP and sterilisation." },
      { name: "Hot-water boilers", text: "Industrial hot-water and heating boilers with efficient, connected controls." },
      { name: "Waste-heat recovery", text: "Recovering energy from exhaust gases to cut fuel costs." },
      { name: "Pumps & pressure boosting", text: "Pumps for water supply, building services and industrial process water." },
    ],
    partners: ["bosch-industrial", "wilo"],
    products: ["Process steam", "Hot water", "CIP", "Water supply"],
  },
];

export type Partner = {
  slug: string;
  name: string;
  logo?: string;
  country: string;
  since?: string;
  focus: string;
  text: string;
  url?: string;
  lines: string[];
  primary?: boolean;
  /** One-line summary for the extended-network grid (from AMS Africa's partners dataset). */
  blurb?: string;
};

export const PARTNERS: Partner[] = [
  {
    slug: "syntegon",
    name: "Syntegon",
    logo: "syntegon.jpg",
    country: "Germany",
    since: "160+ years",
    focus: "Pharma & food processing and packaging",
    text:
      "Formerly Bosch Packaging Technology, Syntegon is a global lifecycle partner to pharmaceutical and food manufacturers, with about 76,000 installed systems served worldwide. AMS Africa was founded in 2019 to represent Syntegon in West and Central Africa.",
    url: "https://www.syntegon.com",
    lines: ["Liquid fill-finish", "Oral solid dosage", "Isolators", "Visual inspection", "Flow wrapping", "VFFS", "Cartoning", "Original spare parts"],
    primary: true,
  },
  {
    slug: "rommelag",
    name: "Rommelag",
    logo: "rommelag.jpg",
    country: "Germany & Switzerland",
    since: "Since 1952",
    focus: "Blow-fill-seal aseptic packaging",
    text: "The inventors of blow-fill-seal. Rommelag's bottelpack machines form, fill and seal plastic containers in one sterile process for liquid and semi-solid pharmaceuticals.",
    url: "https://www.rommelag.com",
    lines: ["bottelpack BFS machines", "Containment systems", "Qualification & validation"],
  },
  {
    slug: "hansella",
    name: "Hansella",
    logo: "hansella.jpg",
    country: "Germany",
    focus: "Confectionery processing",
    since: "Since 1921",
    text: "Confectionery machinery from Viersen since 1921: candy kitchens, forming lines and complete plants for hard and soft candy, chewing gum and bars. Part of Bosch from 1966, Hansella has been a member of the Rotzinger Group since 2021.",
    url: "https://www.rotzingergroup.com/company/our-group-members/hansella",
    lines: ["Candy kitchens", "Uniplast forming lines", "Bar & gum lines", "Turnkey candy plants", "Filling & capping"],
  },
  {
    slug: "coperion",
    name: "Coperion & Schenck Process",
    logo: "coperion-schenck.jpg",
    country: "Germany",
    focus: "Extrusion, feeding & bulk materials handling",
    text: "World market and technology leader in compounding and extrusion, feeding and weighing, and bulk material handling, with brands including K-Tron. More than 20,000 feeders and pneumatic conveying systems are installed worldwide.",
    url: "https://www.coperion.com",
    lines: ["Extrusion", "Feeders", "Pneumatic conveying", "Weighing"],
  },
  {
    slug: "statec-binder",
    name: "Statec Binder",
    logo: "statec-binder.jpg",
    country: "Austria",
    focus: "Bagging & palletising",
    since: "Bagging since 1978",
    text: "Bagging and palletising systems for free-flowing bulk goods, made in Gleisdorf. More than 2,000 machines installed in over 85 countries, for bags from 5 to 50 kg and big bags.",
    url: "https://www.statec-binder.com/en",
    lines: ["Open-mouth bagging", "Form-fill-seal bagging", "Big-bag filling", "Palletising", "Weighing & bag closing"],
  },
  {
    slug: "flexlink",
    name: "FlexLink",
    logo: "flexlink.jpg",
    country: "Sweden · Coesia Group",
    since: "Since 1980",
    focus: "Conveyors & production flow",
    text: "Automated conveyor systems and robotic palletising cells that link machines into one production flow, with stainless and cleanroom variants for food and pharma. Active in more than 60 countries.",
    url: "https://www.flexlink.com",
    lines: ["Plastic-chain conveyors", "Stainless conveyors", "Robotic palletising", "Line design"],
  },
  {
    slug: "yamato",
    name: "Yamato Scale",
    logo: "yamato.jpg",
    country: "Japan",
    focus: "Multihead weighers & checkweighers",
    since: "Since 1920",
    text: "Multihead weighing pioneers: Yamato introduced the first load-cell multihead weigher in 1979. Combination weighers, checkweighers and complete lines for confectionery, snacks, cereals, frozen food and non-food products.",
    url: "https://yamatoscale.com",
    lines: ["Multihead weighers", "Checkweighers", "Integrated weighing systems"],
  },
  {
    slug: "novexx",
    name: "Novexx Solutions",
    logo: "novexx.jpg",
    country: "Germany",
    focus: "Labelling systems",
    text: "Industrial labelling and print-and-apply systems for primary and secondary packaging, from Eching near Munich.",
    url: "https://www.novexx.com",
    lines: ["Print-and-apply", "Label dispensers", "Labelling systems"],
  },
  {
    slug: "bosch-industrial",
    name: "Bosch Industrial",
    logo: "bosch.jpg",
    country: "Germany",
    since: "Boilers since 1865",
    focus: "Industrial steam & hot-water boilers",
    text: "Steam, hot-water and heating boilers for process heat, built in Germany and Austria, with more than 120,000 systems commissioned in over 140 countries.",
    url: "https://www.bosch-industrial.com",
    lines: ["Steam boilers", "Hot-water boilers", "Waste-heat recovery", "Boiler controls"],
  },
  {
    slug: "wilo",
    name: "Wilo",
    country: "Germany",
    since: "Since 1872",
    focus: "Pumps & water systems",
    text: "Pumps and pump systems for building services, water management and industry, from Dortmund. Wilo has its own Nigerian subsidiary, Wilo Pumps Nigeria Limited.",
    url: "https://wilo.com",
    lines: ["Process pumps", "Pressure boosting", "Water supply"],
  },
  { slug: "irm-rimek", name: "IRM Group · Karnavati RIMEK", logo: "irm-karnavati-rimek.jpg", country: "India", focus: "Tablet presses & solid dosage", text: "", lines: [], blurb: "RIMEK rotary tablet presses and solid-dosage machinery from Karnavati, the pharma machinery division of the IRM group in Gujarat." },
  { slug: "chamunda", name: "Chamunda Pharma Machinery", logo: "chamunda.jpg", country: "India · since 1981", focus: "Solid dosage, powder to packaging", url: "https://www.chamunda.in", text: "", lines: [], blurb: "Granulation, roll compaction, blending, tablet presses and tooling for solid-dosage plants. 10,000+ machines installed since 1981." },
  { slug: "akyurek", name: "Akyürek Technology", logo: "akyurek.jpg", country: "Türkiye · since 1973", focus: "Seed & grain processing", url: "https://akyurekltd.com/en/", text: "", lines: [], blurb: "Post-harvest technology from Mersin: seed cleaning and conditioning, optical colour sorting, hulling, drying, storage and turnkey plants for seed, grain, pulses and oilseeds." },
  { slug: "prisma", name: "Prisma Industriale", logo: "prisma.jpg", country: "Italy", focus: "Weighing & inspection", url: "https://www.prismaindustriale.com/en/", text: "", lines: [], blurb: "Checkweighers, metal detectors, X-ray inspection and integrated machines for food, pharma and beverage lines. Made in Italy." },
  { slug: "carugil", name: "Carugil", logo: "carugil.jpg", country: "Spain · since 1971", focus: "Lollipop, gum & chewy lines", url: "https://www.carugil.com", text: "", lines: [], blurb: "Turnkey lines for ball lollipops, gums, chewy candies and toffees: cooking, forming, cooling and bunch, twist, flow-pack or stick-pack wrapping." },
  { slug: "unipack", name: "Unipack", logo: "unipack.jpg", country: "", focus: "Secondary packaging", text: "", lines: [], blurb: "Case sealers, carton erectors and overwrapping machines built for quick changeovers." },
  { slug: "boatopack", name: "Boatopack Packaging Lines", logo: "boatopack.jpg", country: "Italy · since 1957", focus: "Sachet & stick-pack machines", url: "https://boatopack.com", text: "", lines: [], blurb: "High-speed vertical four-side-seal sachet, stick-pack and multi-lane machines, standalone or as turnkey lines with secondary packaging." },
  { slug: "eol-packworld", name: "EOL Packworld", logo: "eol-packworld.jpg", country: "India · since 2010", focus: "End-of-line automation", url: "https://eolpackworld.com", text: "", lines: [], blurb: "Unscramblers, case erectors and packers, sealers, shrink bundlers, tray formers, conveyors and robotic palletisers. 800+ machines deployed." },
  { slug: "fablab", name: "Fablab Engineering", logo: "fablab.jpg", country: "India", focus: "Cleanroom EPC & process machinery", url: "https://fablabindia.com", text: "", lines: [], blurb: "EPC and MEP contracting for pharma plants, cleanroom panels and doors, and Pharmixion granulation, blending and coating machinery." },
  { slug: "tm", name: "TM Engineering", logo: "tm.jpg", country: "", focus: "Line integration", text: "", lines: [], blurb: "Engineering for automated packaging-line integration, controls and spare parts." },
  { slug: "separation", name: "Separation Techniques", logo: "separation-techniques.jpg", country: "India", focus: "Separation & filtration", text: "", lines: [], blurb: "Centrifuges, filtration and liquid–solid separation for pharmaceutical and chemical processing." },
  { slug: "m-i", name: "M-I Packaging Solutions", logo: "m-i.jpg", country: "", focus: "Tooling & retrofits", text: "", lines: [], blurb: "Change parts, tooling and modular retrofits for existing packaging machinery." },
];

export const partnerBySlug = (s: string) => PARTNERS.find((p) => p.slug === s);
export const FEATURED_PARTNERS = PARTNERS.filter((p) => p.text);
export const NETWORK_PARTNERS = PARTNERS.filter((p) => !p.text);

// AMS Africa's own Equipment Lifecycle diagram (amsa.com.ng/our-services).
/** AMS Africa's way of working, from first contact to aftersales: the home slider and the 3D page share it. */
export const JOURNEY = [
  {
    n: "01",
    image: IMG.pharmaTeam,
    items: ["Your product","Target output","Floor space","Budget"],
    label: "Reach out",
    title: "Tell us what you want to produce.",
    text: "Call, email or use our enquiry form. Our engineers start with your product, target output, floor space and budget.",
    cta: { href: "/contact/", label: "Start an enquiry" },
  },
  {
    n: "02",
    image: OEM.syntiso,
    items: ["OEM shortlist","Line layout","Clear quotation"],
    label: "Expert advice",
    title: "We match you with the right machine.",
    text: "From our OEM partners' portfolios, Syntegon, Rommelag, Yamato and more, we recommend the machine and line set-up that fits your product, with a clear quotation.",
    cta: { href: "/partners/", label: "Our OEM partners" },
  },
  {
    n: "03",
    image: IMG.port,
    items: ["Shipping","Customs clearance","Site delivery"],
    label: "Delivery",
    title: "We bring it down to you.",
    text: "We manage the journey from the OEM's factory in Europe or Asia to your floor: shipping, customs clearance and site delivery, with one partner accountable.",
    cta: { href: "/services/#logistics", label: "Logistics & supply" },
  },
  {
    n: "04",
    image: IMG.fieldParts,
    items: ["Installation","Commissioning","Operator training","Embedded engineer"],
    label: "Installation & start-up",
    title: "Our engineers get you producing.",
    text: "Installation, commissioning and acceptance on your floor, with operator training and an engineer alongside your team until the line holds its output.",
    cta: { href: "/services/#field-service", label: "Field service" },
  },
  {
    n: "05",
    image: IMG.engineer,
    items: ["Original spare parts","Preventive maintenance","Field service","Upgrades"],
    label: "Aftersales",
    title: "We stay for the life of the machine.",
    text: "Original spare parts, preventive maintenance and field service when you need it, plus upgrades as your production grows.",
    cta: { href: "/services/#after-sales", label: "Aftersales support" },
  },
];

export const LIFECYCLE = [
  {
    n: "01",
    phase: "Commissioning",
    title: "Start right",
    text: "Installation, first runs and acceptance on your floor, with the formats, kits and operator training a new line needs on day one.",
    items: ["Assortment kits", "Training", "Formats", "Service agreements"],
  },
  {
    n: "02",
    phase: "Ramp-up",
    title: "Reach rated speed",
    text: "An engineer stays embedded with your team until the line holds its output, not just until it starts.",
    items: ["Assortment kits", "Training", "Service agreements", "Embedded engineer"],
  },
  {
    n: "03",
    phase: "Operation",
    title: "Keep it running",
    text: "Preventive kits, identified spare parts, audits and overhauls planned around your production calendar, plus remote and data services.",
    items: ["Preventive maintenance kits", "Spare-parts identification", "Training programmes", "Field service agreements", "Embedded engineer", "Technical audits", "Overhauls", "Format parts", "Remote & data services"],
  },
  {
    n: "04",
    phase: "Modernisation",
    title: "Make it better",
    text: "Control upgrades and modernisation kits that add capability, safety and new formats to machines you already own.",
    items: ["Modernisation kits", "Field service", "Format parts", "Control upgrade", "Overhauls"],
  },
  {
    n: "05",
    phase: "Phase-out",
    title: "Give it a second life",
    text: "Relocation, overhaul or resale: equipment leaves one line responsibly and often starts again on another.",
    items: ["Second-hand machines", "Relocation services", "Modernisation kits", "Overhauls", "Control upgrade"],
  },
];

export const SERVICES = [
  {
    slug: "field-service",
    n: "01",
    title: "Field service operations",
    text: "Field service, available locally: factory-trained engineers based in Lagos, original parts within reach and a modular preventive maintenance agreement built around your production plan. Planned service intervals and trained operators mean fewer stoppages and longer machine life.",
    points: ["Assembly, installation & commissioning", "Maintenance & repairs", "Modernisation & retrofitting", "Embedded operational resources", "Engineer & operator training", "Project planning support", "Factory & site acceptance tests (FAT/SAT)", "End-of-life equipment management"],
    extra: {
      title: "A strong on-site presence, tailored to your needs",
      items: ["Local support from specialists", "Long-term expertise for the best possible results", "Personal production support and coaching", "Engineer and operator training on site", "Less downtime through optimisation and modernisation"],
    },
    image: OEM.technician,
  },
  {
    slug: "after-sales",
    n: "02",
    title: "After sales & spare parts",
    text: "Our after-sales desk serves customers across West and Central Africa. We identify the right original part from your machine's own documentation, handle procurement and help resolve technical issues, so the right part arrives the first time and the line is back up fast.",
    points: ["Original spare parts", "Preventive maintenance kits", "Format & change parts", "Spare-parts identification", "Service agreements"],
    image: IMG.fieldParts,
    video: { src: "/media/amsa-aftersales.mp4", poster: "/media/amsa-aftersales-poster.webp", duration: "0:22", title: "After sales at AMS Africa, presented by Olumide Omoyele" },
  },
  {
    slug: "logistics",
    n: "03",
    title: "Logistics & supply chain",
    text: "Processing and packaging equipment only earns money once it is running. We manage the whole journey from the OEM's factory in Europe or Asia to your floor in West or Central Africa, so procurement deals with one partner instead of five.",
    points: ["Supply chain management", "Customs clearance expertise", "Warehousing", "Regional distribution", "After-sales support", "Machine relocation"],
    image: IMG.port,
  },
  {
    slug: "modernisation",
    n: "04",
    title: "Modernisation & retrofitting",
    text: "Upgrades for older machines: new controls, safety, formats and modernisation kits, so installed equipment keeps pace with new products and regulations.",
    points: ["Control upgrades", "Modernisation kits", "New formats", "Second-hand & relocated machines"],
    extra: {
      title: "You want maximum output. We bring the right input.",
      items: ["Upgrades for higher performance", "The latest technology and up-to-date safety features", "Complete refurbishment programmes", "Machine rebuilds, overhauls and relocations", "Line reconfiguration and recommissioning"],
    },
    image: OEM.parts,
  },
  {
    slug: "training",
    n: "05",
    title: "Operator & maintenance training",
    text: "Hands-on training for operators and technicians at commissioning and throughout the machine's life, so your own team can run and maintain the line with confidence.",
    points: ["Operator training", "Maintenance training", "Training programmes", "Changeover practice"],
    image: OEM.training,
  },
];

export type Client = { name: string; logo: string; group: "pharma" | "food" | "fmcg" };
const c = (name: string, logo: string, group: Client["group"]): Client => ({ name, logo: `${logo}.jpg`, group });

export const CLIENTS: Client[] = [
  c("Nestlé", "nestle", "food"), c("Unilever", "unilever", "fmcg"), c("Mondelēz International", "mondelez", "food"),
  c("Fidson Healthcare", "fidson", "pharma"), c("Emzor Pharmaceuticals", "emzor", "pharma"), c("pladis", "pladis", "food"),
  c("Olam", "olam", "food"), c("Promasidor", "promasidor", "food"), c("Swiss Pharma Nigeria", "swipha", "pharma"),
  c("Dangote Flour Mills", "dangote-flour", "food"), c("PZ Wilmar", "pz-wilmar", "fmcg"), c("Shalina Healthcare", "shalina", "pharma"),
  c("Perfetti Van Melle", "perfetti-van-melle", "food"), c("GB Foods", "gb-foods", "food"), c("Vitabiotics", "vitabiotics", "pharma"),
  c("Twinings Ovaltine", "twinings-ovaltine", "food"), c("Chi Pharmaceuticals", "chi-pharma", "pharma"), c("Beloxxi", "beloxxi", "food"),
];

export const CLIENTS_MORE: Client[] = [
  c("Afrab-Chem", "afrab-chem", "pharma"), c("Me Cure Industries", "me-cure", "pharma"), c("Juhel Nigeria", "juhel", "pharma"),
  c("Unique Pharmaceuticals", "unique-pharma", "pharma"), c("Med-In Pharmaceuticals", "med-in", "pharma"), c("Evans Therapeutics", "evans-therapeutics", "pharma"),
  c("Orange Drugs", "orange-drugs", "pharma"), c("Sun Pharma", "sun-pharma", "pharma"), c("Drugfield Pharmaceuticals", "drugfield", "pharma"),
  c("Mopson Pharmaceutical", "mopson", "pharma"), c("Intravenous Infusions", "intravenous-infusions", "pharma"), c("Krishat Pharma", "krishat-pharma", "pharma"),
  c("Nigerian-German Chemicals", "ngc", "pharma"), c("Mevish Pharma", "mevish", "pharma"), c("Mira Pharmaceuticals", "mira", "pharma"),
  c("Meyer Vitabiotics", "meyer-vitabiotics", "pharma"), c("Trinacx", "trinacx", "pharma"),
  c("Sumal Foods", "sumal", "food"), c("Yale Foods", "yale", "food"), c("Chococam", "chococam", "food"), c("Patisen", "patisen", "food"),
  c("Marsavco", "marsavco", "fmcg"), c("Mamuda Group", "mamuda", "fmcg"), c("Crown Flour Mills", "crown-flour-mills", "food"),
  c("Sona Agro Allied Foods", "sona-agro", "food"), c("Sword Sweets", "sword", "food"), c("Graceco", "graceco", "food"),
  c("Noujaïm Confiseur", "noujaim", "food"), c("Niche Cocoa", "niche-cocoa", "food"), c("NASCON Allied Industries", "nascon", "food"),
  c("Royal Salt", "royal-salt", "food"), c("Cormart", "cormart", "fmcg"), c("Kewalram Chanrai Group", "kewalram-chanrai", "fmcg"),
  c("Fareast Mercantile", "fareast-mercantile", "fmcg"), c("JOF Nigeria", "jof", "fmcg"), c("SODEMA", "sodema", "fmcg"),
  c("Sodima", "sodima", "fmcg"), c("Cadyst Invest", "cadyst", "food"), c("Tefos", "tefos", "fmcg"),
  c("Biscuiterie Wehbé", "wehbe", "food"), c("Genesis", "genesis", "fmcg"),
];

export const ALL_CLIENTS = [...CLIENTS, ...CLIENTS_MORE];

export const MILESTONES = [
  { y: "2014", t: "The team forms inside Bosch Packaging Technology's West Africa operation, serving food and pharma plants." },
  { y: "2019", t: "Bosch sells its packaging business, which becomes Syntegon. All Manufacturing Solution Africa Ltd is registered in Lagos to represent it." },
  { y: "2020", t: "Bosch Packaging Technology is renamed Syntegon worldwide; AMS Africa continues as its regional partner." },
  { y: "Since", t: "Hansella, Schenck Process, Statec Binder, Unipack, Carugil and more OEMs appoint AMS Africa as their representative." },
  { y: "Today", t: "20+ OEM partners, 50+ enterprise clients and 15+ markets across West and Central Africa." },
];

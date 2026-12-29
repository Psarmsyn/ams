// Partner profile pages (/partners/[slug]/). AMS Africa is a licensed partner of each OEM, and the
// details below are taken from each manufacturer's own website (checked December 2026, source in
// `source`). Keep figures to what those pages state; see docs/content-sources.md.

import type { Img, Tech } from "./content";

export type Profile = {
  hq: string;
  tagline: string;
  about: string[];
  facts: { value: string; label: string }[];
  range: Tech[];
  industries?: string[];
  hero: Img;
  gallery: Img[];
  source: string;
  /** Set when a fact could only be confirmed from trade directories, not the OEM's own site. */
  sourceNote?: string;
};

const o = (name: string, alt: string, credit: string, contain = false): Img => ({ src: `/images/oem/${name}.webp`, alt, credit, contain });

export const PROFILES: Record<string, Profile> = {
  syntegon: {
    hq: "Waiblingen, Germany",
    tagline: "Processing and packaging technology for pharma and food, across the whole machine lifecycle.",
    about: [
      "Syntegon, formerly Bosch Packaging Technology, builds processing and packaging lines for the pharmaceutical and food industries: from sterile fill-finish and oral solid dosage to flow wrapping, vertical bagging and cartoning.",
      "With tens of thousands of systems installed worldwide, Syntegon's focus goes beyond the machine itself: retrofits, original spare parts, training and service keep lines productive for decades.",
      "AMS Africa was founded in 2019 to represent Syntegon in West and Central Africa, and remains its principal partner in the region.",
    ],
    facts: [
      { value: "160+", label: "years of engineering history" },
      { value: "≈76,000", label: "installed systems served worldwide" },
      { value: "2019", label: "AMS Africa appointed for West & Central Africa" },
    ],
    range: [
      { name: "Liquid pharma & fill-finish", text: "Vial, ampoule, syringe and cartridge filling with isolators and freeze dryers." },
      { name: "Oral solid dosage", text: "Granulation, tablet presses, coating and capsule filling (GKF series)." },
      { name: "Inspection", text: "Automated visual inspection and leak testing for parenterals." },
      { name: "Flow wrapping", text: "Horizontal flow wrappers such as the HFX, with robotic feeding for bars and biscuits." },
      { name: "Vertical form-fill-seal", text: "SVX bagmakers for snacks, powders and frozen products, including paper films." },
      { name: "Cartoning & service", text: "Cartoners, case packers, retrofits and original spare parts." },
    ],
    industries: ["Pharmaceuticals", "Confectionery", "Dry food", "Snacks", "Biscuits & bakery", "Frozen food"],
    hero: o("sy-hfx-poster", "Syntegon HFX flow wrapper running a paper multipack", "Syntegon"),
    gallery: [
      o("sy-syntiso-robot", "Robot arm working inside a Syntegon SynTiso aseptic isolator", "Syntegon"),
      o("sy-gkf2600", "Syntegon GKF capsule filling machine", "Syntegon", true),
      o("sy-svx-agile", "Syntegon SVX Agile vertical form-fill-seal machine", "Syntegon", true),
      o("sy-technician", "Syntegon service technician beside a packaging line", "Syntegon"),
    ],
    source: "https://www.syntegon.com",
  },

  rommelag: {
    hq: "Germany & Switzerland",
    tagline: "The inventor of blow-fill-seal: aseptic packaging for liquid and semi-solid products.",
    about: [
      "Rommelag invented Blow-Fill-Seal (BFS) technology. Its bottelpack machines form, fill and seal break-proof polymer containers in one seamless, fully automated aseptic process, with wide freedom in container design.",
      "bottelpack lines are among the most space-efficient aseptic filling machines available, which saves valuable cleanroom area. Alongside the machines, Rommelag offers contract filling and product development for customers who want to trial BFS or cover production peaks.",
    ],
    facts: [
      { value: "37,500", label: "BFS containers per hour, top output" },
      { value: "0.1–20 ml", label: "ampoule filling volumes" },
      { value: "100–1,000 ml", label: "bottle filling volumes" },
    ],
    range: [
      { name: "Ampoule filling machines", text: "bp 460 and bp 500 series for ophthalmics, inhalation solutions and small-volume injectables, up to 31,000 ampoules an hour." },
      { name: "Bottle filling machines", text: "bp 321, 360, 364 and the bp 700 platform for infusions, irrigation solutions and other large-volume parenterals." },
      { name: "Contract filling (CDMO)", text: "BFS filling and product development without the investment risk of a new line." },
      { name: "Services", text: "Factory planning, production optimisation, qualification and lifecycle support." },
    ],
    industries: ["Pharmaceuticals", "Chemicals", "Cosmetics"],
    hero: o("ro-eyedrops", "Eye drops dispensed from a blow-fill-seal single-dose ampoule", "Rommelag"),
    gallery: [
      o("ro-bp730", "Rommelag bottelpack bp 730 bottle filling machine", "Rommelag", true),
      o("ro-ampoules", "Labelled BFS single-dose ampoules for eye drops", "Rommelag", true),
      o("ro-bp550", "Rommelag bottelpack bp 550 ampoule machine", "Rommelag", true),
      o("ro-infusion", "BFS bottle for infusion solutions", "Rommelag", true),
    ],
    source: "https://www.rommelag.com/en/",
  },

  hansella: {
    hq: "Viersen, Germany",
    tagline: "Confectionery processing since 1921: candy kitchens, forming lines and complete turnkey plants.",
    about: [
      "Founded in Viersen, near Düsseldorf, in 1921, Hansella is one of Germany's most established builders of confectionery machinery: kitchens and processing lines for hard and soft candy, chewing gum, bars and similar products.",
      "Hansella was part of Bosch from 1966 and has traded again under its own name since 2021, as a member of the Swiss Rotzinger Group. Its technical centre in Viersen lets customers develop and test new recipes before they invest.",
      "Hansella is also the group's competence centre for filling and capping containers for the pharma and cosmetics industries.",
    ],
    facts: [
      { value: "1921", label: "founded in Viersen" },
      { value: "1M+", label: "candy pieces per hour on die forming lines" },
      { value: "240 m/min", label: "rope speed on Uniplast lines" },
    ],
    range: [
      { name: "Candy kitchens", text: "Cooking for hard candy, chewy candy, toffee and caramel masses, with pipe-bundle, coil and scraped-surface heat exchangers." },
      { name: "Uniplast die forming lines", text: "Filled chewing-gum pillows, highly filled hard candy, very small candy and ring-eye candy." },
      { name: "Bar & gum lines", text: "Mass preparation, forming and cooling for cereal bars and chewing gum." },
      { name: "Turnkey candy plants", text: "From raw-material handling to forming and cooling, with complete documentation." },
      { name: "Filling & capping", text: "Container filling and closing for pharma and cosmetics." },
    ],
    industries: ["Confectionery", "Bars", "Chewing gum", "Pharma packaging", "Cosmetics"],
    hero: o("hn-melt", "Striped hard candies from a Hansella forming line", "Hansella · Rotzinger Group"),
    gallery: [
      o("hn-candies", "Filled soft candies", "Hansella · Rotzinger Group"),
      o("hn-bar-line", "Cereal bars being cut on a Hansella bar line", "Hansella · Rotzinger Group"),
      o("hn-hq", "Hansella headquarters in Viersen, Germany", "Hansella · Rotzinger Group"),
    ],
    source: "https://www.rotzingergroup.com/company/our-group-members/hansella",
  },

  coperion: {
    hq: "Germany",
    tagline: "Compounding, extrusion, feeding and bulk material handling, under one roof.",
    about: [
      "Coperion is a world market and technology leader in compounding and extrusion, feeding and weighing, and bulk material handling, with services along the whole process chain.",
      "Its brands include Coperion, K-Tron, Herbold Meckesheim, Shick Esteve, Kemutec and Mucon. For food and pharma plants that means extruders, precise gravimetric feeders, pneumatic conveying and hygienic components that move ingredients safely from bag or silo to the process.",
    ],
    facts: [
      { value: "20,000+", label: "feeders & pneumatic conveying systems installed" },
      { value: "15,000+", label: "compounding machines & extruders installed" },
      { value: "10,000+", label: "bulk materials handling systems installed" },
    ],
    range: [
      { name: "Twin-screw extruders", text: "ZSK and STS extruders for food, snacks, pet food and other products." },
      { name: "K-Tron feeders", text: "Gravimetric and volumetric feeders, belt scales and weigh feeders." },
      { name: "Pneumatic conveying", text: "Dilute and dense-phase conveying, vacuum loaders and receivers." },
      { name: "Bulk handling components", text: "Rotary, diverter and slide-gate valves, filters and separators." },
      { name: "Bag dump & big-bag discharge", text: "Hygienic ingredient intake for food and pharma." },
      { name: "Plants & systems", text: "Complete process lines, validated in Coperion test centres." },
    ],
    industries: ["Food", "Pharmaceuticals", "Chemicals", "Plastics", "Minerals"],
    hero: o("co-feeders", "Coperion K-Tron feeders dosing ingredients", "Coperion"),
    gallery: [
      o("co-extruder", "Coperion STS twin-screw extruder", "Coperion", true),
      o("co-material", "Engineer at a Coperion material handling test centre", "Coperion"),
      o("co-valve", "Coperion employee assembling a diverter valve", "Coperion"),
      o("co-bag-dump", "Coperion K-Tron bag dump station for ingredient feeding", "Coperion", true),
    ],
    source: "https://www.coperion.com/en/",
  },

  "statec-binder": {
    hq: "Gleisdorf, Austria",
    tagline: "High-performance bagging and palletising systems for free-flowing bulk goods, made in Austria.",
    about: [
      "STATEC BINDER builds bagging and palletising systems for powders, granules and other free-flowing bulk materials. The company is a joint venture, formed in 2008, of Binder+Co AG and BT-Systems GmbH, and draws on Binder+Co's first bagging machine of 1978.",
      "More than 2,000 machines are installed on every continent. The range covers 5 to 50 kg bags, big-bag filling and complete end-of-line systems, all developed and built in Gleisdorf.",
    ],
    facts: [
      { value: "2,000+", label: "machines installed" },
      { value: "85+", label: "countries with references" },
      { value: "40+", label: "agencies worldwide" },
      { value: "45+", label: "years of bagging experience" },
    ],
    range: [
      { name: "Open-mouth bagging", text: "Fully automatic bagging of pre-made open-mouth bags." },
      { name: "Form-fill-seal bagging", text: "STRATOSPAC machines that form bags from tubular film, fill and seal them." },
      { name: "Big-bag filling", text: "Filling stations for FIBCs." },
      { name: "Semi-automatic lines", text: "Lower-output bagging with manual bag placement." },
      { name: "Palletising", text: "High-level, robot and portal palletisers, including the STRATOSPAL." },
      { name: "Weighing & bag closing", text: "Net weighers, sewing and sealing units." },
    ],
    industries: ["Food", "Animal feed & pet food", "Agriculture", "Chemicals", "Petrochemicals", "Minerals"],
    hero: o("sb-stratospac", "STATEC BINDER STRATOSPAC form-fill-seal bagging line", "STATEC BINDER"),
    gallery: [
      o("sb-stratospal", "STATEC BINDER STRATOSPAL palletiser stacking bags", "STATEC BINDER"),
      o("sb-assembly", "STATEC BINDER assembly hall in Gleisdorf", "STATEC BINDER"),
      o("sb-hq", "STATEC BINDER headquarters in Gleisdorf, Austria", "STATEC BINDER"),
    ],
    source: "https://www.statec-binder.com/en",
  },

  flexlink: {
    hq: "Gothenburg, Sweden",
    tagline: "Automated conveyor systems and robotic cells that link machines into one production flow.",
    about: [
      "FlexLink, part of the Coesia Group, designs automated production and material-flow solutions: conveyors that link machines, balance lines and keep product moving, plus collaborative and industrial robots for palletising.",
      "Since 1980 FlexLink has worked through a global partner network. Its stainless-steel conveyors meet strict hygiene standards for wet and dry food processes, and its controlled-environment solutions run in cleanrooms and dry rooms.",
    ],
    facts: [
      { value: "60+", label: "countries served" },
      { value: "5,000+", label: "projects a year" },
      { value: "9,000+ km", label: "of conveyor lines installed" },
      { value: "1,300+", label: "employees" },
    ],
    range: [
      { name: "Conveyor systems", text: "Modular plastic-chain and aluminium conveyors for fast, flexible transport." },
      { name: "Stainless-steel conveyors", text: "Hygienic designs for wet and dry food and beverage processes." },
      { name: "Cobots & robots", text: "Collaborative and industrial robotic palletising cells." },
      { name: "Controlled-environment flow", text: "Material flow for cleanrooms, dry rooms and other sensitive areas." },
      { name: "Line design tools", text: "Engineering tools that speed up layout and project planning." },
    ],
    industries: ["Food", "Beverages", "Pharmaceuticals", "Personal care", "Tissue"],
    hero: o("fl-food", "FlexLink stainless-steel conveyor carrying juice bottles", "FlexLink"),
    gallery: [
      o("fl-robot-palletising", "FlexLink robot palletising cases from a conveyor", "FlexLink"),
      o("fl-cobots", "FlexLink cobot picking cases from a conveyor", "FlexLink"),
      o("fl-hq", "FlexLink headquarters in Gothenburg, Sweden", "FlexLink"),
    ],
    source: "https://www.flexlink.com/en",
  },

  yamato: {
    hq: "Akashi, Japan",
    tagline: "Multihead weighing pioneers: combination weighers, checkweighers and complete packaging lines.",
    about: [
      "Yamato Scale was founded in Japan in 1920 as Kawanishi Machinery and became a leader in industrial weighing. It was one of the first to see the potential of multihead weighing, and in 1979 introduced the first multihead weigher equipped with load cells.",
      "Today Yamato supplies multihead weighers, computer combination weighers and checkweighers for food and non-food products, and complete weighing and packaging lines built around them.",
    ],
    facts: [
      { value: "1920", label: "founded in Japan" },
      { value: "1979", label: "first load-cell multihead weigher" },
      { value: "1988", label: "first mixing software for multihead weighers" },
    ],
    range: [
      { name: "Multihead weighers", text: "Fast, accurate portioning that cuts product giveaway." },
      { name: "Computer combination weighers", text: "Solutions for sticky, fragile and mixed products." },
      { name: "Checkweighers", text: "In-line weight control after packing." },
      { name: "Complete packaging lines", text: "Feeding, weighing and bagging integrated by one supplier." },
    ],
    industries: ["Confectionery", "Snacks", "Bakery", "Cereals", "Nuts", "Frozen food", "Fresh produce", "Meat & fish"],
    hero: o("ya-weigher-line", "Yamato multihead weigher on a packaging platform", "Yamato Scale", true),
    gallery: [
      o("ya-cereals", "Cereals, seeds and grains, typical multihead weighing applications", "Yamato Scale"),
      o("ya-gummies", "Gummy sweets, a typical multihead weighing application", "Yamato Scale", true),
      o("ya-bakery", "Doughnuts and bakery products weighed on Yamato systems", "Yamato Scale"),
    ],
    source: "https://yamatoscale.com/company/",
  },

  novexx: {
    hq: "Eching (Munich), Germany",
    tagline: "Industrial labelling: print-and-apply systems, labellers and label printers.",
    about: [
      "Novexx Solutions develops and builds labelling and identification systems for industry: print-and-apply systems, automatic labellers, label printers and thermal-transfer overprinters, together with labels, ribbons and software.",
      "The company has its roots in Avery Dennison's industrial labelling division and is part of the Possehl group.",
    ],
    facts: [
      { value: "55+", label: "years of labelling experience" },
      { value: "11", label: "locations worldwide" },
    ],
    range: [
      { name: "Print-and-apply systems", text: "Printing and applying labels in-line on products, cartons and pallets." },
      { name: "Labellers", text: "Automatic dispensers for primary and secondary packaging." },
      { name: "Label printers", text: "Industrial printers for variable data." },
      { name: "Thermal-transfer overprinters", text: "Batch, date and code printing on film and labels." },
    ],
    industries: ["Food", "Pharmaceuticals", "Logistics", "Consumer goods"],
    hero: o("sy-cartons", "Printed and labelled cartons", "Syntegon", true),
    gallery: [],
    source: "https://www.novexx.com",
    sourceNote: "Novexx's website could not be read when this page was prepared; details are from trade directories and should be checked against novexx.com.",
  },

  "bosch-industrial": {
    hq: "Gunzenhausen, Germany",
    tagline: "Steam, hot-water and heating boilers for industry, built in Germany and Austria since 1865.",
    about: [
      "Bosch Industriekessel has developed and built customer-specific systems for thermal and process heat for more than 160 years. The company was founded by Philipp Loos in 1865, joined Bosch in 2009 and now trades as Bosch Industrial.",
      "Its systems generate steam, hot water and heat efficiently for industry, energy suppliers and large buildings, from shell boilers and waste-heat recovery to digital controls that track efficiency.",
    ],
    facts: [
      { value: "120,000+", label: "boiler systems commissioned" },
      { value: "140+", label: "countries" },
      { value: "1865", label: "founded" },
    ],
    range: [
      { name: "Steam boilers", text: "Shell boilers, including electric versions, for process steam, CIP and sterilisation." },
      { name: "Hot-water boilers", text: "Industrial hot-water boilers for process and building heat." },
      { name: "Heat recovery", text: "Waste-heat boilers and economisers that cut fuel costs." },
      { name: "Controls & connectivity", text: "Boiler control and remote monitoring for efficient, safe operation." },
      { name: "System components", text: "Water treatment, feedwater and condensate modules." },
    ],
    industries: ["Food & beverages", "Pharmaceuticals", "Manufacturing", "Energy suppliers", "Large buildings"],
    hero: o("bi-boiler-hall", "Bosch industrial steam boilers in a reference installation", "Bosch Industrial"),
    gallery: [
      o("bi-boiler-house", "Two Bosch industrial boilers in a multi-storey boiler house", "Bosch Industrial"),
      o("bi-boiler-factory", "Bosch hybrid boiler at the factory before shipping", "Bosch Industrial"),
    ],
    source: "https://www.bosch-industrial.com/global/en/commercial-industrial/knowledge/about-us/bosch-industriekessel/",
  },

  wilo: {
    hq: "Dortmund, Germany",
    tagline: "Premium pumps and pump systems for building services, water management and industry.",
    about: [
      "Wilo develops and builds pumps, pump systems and related solutions for building services, water management and industry. Around 9,000 people work for the group, which has been thinking ahead on water for more than 150 years.",
      "Wilo entered the Nigerian market in 2010 and set up its subsidiary, Wilo Pumps Nigeria Limited, in 2013.",
    ],
    facts: [
      { value: "150+", label: "years of pump engineering" },
      { value: "≈9,000", label: "employees worldwide" },
      { value: "2013", label: "Wilo Pumps Nigeria Ltd established" },
    ],
    range: [
      { name: "Industrial process pumps", text: "Pumps for process water, cooling and heating circuits." },
      { name: "Pressure boosting", text: "Water supply and booster sets for plants and buildings." },
      { name: "Fire-fighting systems", text: "Wilo-SiFire sets for sprinkler and hydrant supply." },
      { name: "Wastewater & drainage", text: "Sewage lifting units and solids separation systems." },
    ],
    industries: ["Industry", "Water management", "Building services"],
    hero: o("wi-waterworks", "Wilo pumps installed in a waterworks", "Wilo"),
    gallery: [o("wi-nigeria", "Wilo pumps on display at the Wilo Nigeria launch", "Wilo")],
    source: "https://wilo.com/ng/en/",
  },
};

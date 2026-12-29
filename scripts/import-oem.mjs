// Converts the OEM images downloaded into _source/oem (see docs/content-sources.md)
// into web-ready WebP files in public/images/oem. Never upscales.
// Usage: node scripts/import-oem.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const MAP = {
  // out name: [source file, max width]
  "sy-syntiso": ["raw-sy-syntiso", 1920],
  "sy-syntiso-robot": ["raw-sy-syntiso-sq", 1080],
  "sy-alf5000": ["raw-sy-alf5000", 1080],
  "sy-vial-line": ["raw-sy-vial-hero", 2000],
  "sy-vials": ["raw-sy-vials-flex", 1200],
  "sy-inspection": ["raw-sy-inspection", 1200],
  "sy-freezedryer": ["raw-sy-freezedryer", 1600],
  "sy-lyobeta": ["raw-sy-lyobeta", 1080],
  "sy-tablets": ["raw-sy-tablets", 1920],
  "sy-tpr500": ["raw-sy-tpr500", 800],
  "sy-gkf2600": ["raw-sy-gkf2600", 750],
  "sy-capsules": ["raw-sy-capsule-hdr", 2000],
  "sy-pharma-operator": ["raw-sy-pharma-banner", 1080],
  "sy-cartoner": ["raw-sy-cartoning-banner", 1400],
  "sy-cartons": ["raw-sy-cartoning", 1136],
  "sy-isolator-operator": ["raw-sy-install", 800],
  "sy-confectionery": ["raw-sy-confectionery", 1140],
  "sy-candy-kitchen": ["raw-sy-candy-kitchen", 500],
  "sy-hfx": ["raw-sy-hfx", 2000],
  "sy-hfx-poster": ["raw-sy-hfx-poster", 1280],
  "sy-flowline": ["raw-sy-flowline", 1920],
  "sy-svx-agile": ["raw-sy-svx-agile", 1400],
  "sy-svx-duplex": ["raw-sy-svx-duplex", 1800],
  "sy-next-line": ["raw-sy-next-line", 2200],
  "sy-technician": ["raw-sy-technician", 1000],
  "sy-parts": ["raw-sy-parts", 1000],
  "sy-training": ["raw-sy-services-banner", 1080],
  "sy-food-operators": ["raw-sy-food-banner", 1200],
  "ro-bp550": ["raw-ro-bp550", 1400],
  "ro-bp-render": ["raw-ro-render", 1600],
  "fl-robot-palletising": ["raw-fl-robots", 1920],
  "fl-stainless": ["raw-fl-stainless", 1920],
  "ya-weigher-line": ["raw-ya-line", 600],
  "ya-gummies": ["raw-ya-gummy", 1024],
  "bi-boiler-hall": ["raw-bi-hall", 770],
  "bi-boiler-house": ["raw-bi-plant", 770],
  "bi-boiler-factory": ["raw-bi-hybrid", 651],
  "hn-bar-line": ["raw-rz-bar", 1600],
  "hn-biscuit-line": ["raw-rz-food", 1600],
  "co-extruder": ["raw-co-extruder", 1600],
  "co-bag-dump": ["raw-co-bagdump", 1000],
};

await mkdir("public/images/oem", { recursive: true });
let total = 0;
for (const [name, [src, w]] of Object.entries(MAP)) {
  const info = await sharp(`_source/oem/${src}`)
    .resize({ width: w, withoutEnlargement: true })
    .flatten({ background: "#ffffff" })
    .webp({ quality: 78, effort: 6 })
    .toFile(`public/images/oem/${name}.webp`);
  total += info.size;
  console.log(name.padEnd(22), `${info.width}x${info.height}`, Math.round(info.size / 1024) + "KB");
}
console.log("total", (total / 1e6).toFixed(1), "MB");

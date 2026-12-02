// Generates gradient product tiles in public/products. Run: node scripts/gen-product-art.mjs
import { writeFileSync } from "node:fs";

const ART = {
  buds: ["🎧", "#5b2be0", "#c084fc"],
  powerbank: ["🔋", "#0ea5e9", "#a7f3d0"],
  stand: ["💻", "#334155", "#94a3b8"],
  notebook: ["📓", "#f97316", "#fde68a"],
  highlighters: ["🖍️", "#ec4899", "#fbcfe8"],
  timer: ["⏱️", "#14b8a6", "#ccfbf1"],
  led: ["🌈", "#7c3aed", "#f472b6"],
  fridge: ["🧊", "#0284c7", "#e0f2fe"],
  ramen: ["🍜", "#dc2626", "#fed7aa"],
  coldbrew: ["☕", "#78350f", "#fcd34d"],
  hoodie: ["🧥", "#4319c4", "#c6f432"],
  stickers: ["✨", "#db2777", "#c6f432"],
};

for (const [name, [emoji, from, to]] of Object.entries(ART)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="470" cy="120" r="150" fill="#fff" fill-opacity=".12"/><circle cx="90" cy="520" r="110" fill="#000" fill-opacity=".08"/><text x="300" y="300" font-size="260" text-anchor="middle" dominant-baseline="central">${emoji}</text></svg>`;
  writeFileSync(new URL(`../public/products/${name}.svg`, import.meta.url), svg);
}
console.log(`wrote ${Object.keys(ART).length} tiles`);

const PALETTES = {
  emerald: { bg: "#16382C", mid: "#1F4A3A", accent: "#C4A574", light: "#F4EFE4" },
  maroon: { bg: "#4A1F2A", mid: "#6B2D3C", accent: "#C4A574", light: "#F4EFE4" },
  beige: { bg: "#D8C3A5", mid: "#E8D7BE", accent: "#16382C", light: "#F7F3EB" },
  forest: { bg: "#0F2E24", mid: "#1B3A2F", accent: "#C4A574", light: "#F4EFE4" },
  ivory: { bg: "#F4EFE4", mid: "#E7DCC8", accent: "#1B3A2F", light: "#FFFFFF" },
  gold: { bg: "#C4A574", mid: "#D4BC91", accent: "#16382C", light: "#F7F3EB" },
  charcoal: { bg: "#2C2C2C", mid: "#3A3A3A", accent: "#C4A574", light: "#F4EFE4" },
  cream: { bg: "#EFE6D6", mid: "#F7F3EB", accent: "#6B2D3C", light: "#FFFFFF" },
};

function svg(w, h, bg, mid, accent, light, label) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <ellipse cx="${w * 0.5}" cy="${h * 0.62}" rx="${w * 0.28}" ry="${h * 0.38}" fill="${mid}" opacity="0.9"/>
  <ellipse cx="${w * 0.5}" cy="${h * 0.28}" rx="${w * 0.12}" ry="${h * 0.1}" fill="${light}" opacity="0.35"/>
  <path d="M${w * 0.5} ${h * 0.18} C${w * 0.35} ${h * 0.32}, ${w * 0.32} ${h * 0.55}, ${w * 0.5} ${h * 0.78} C${w * 0.68} ${h * 0.55}, ${w * 0.65} ${h * 0.32}, ${w * 0.5} ${h * 0.18}Z" fill="${accent}" opacity="0.25"/>
  <line x1="${w * 0.2}" y1="${h * 0.08}" x2="${w * 0.8}" y2="${h * 0.08}" stroke="${accent}" stroke-width="1"/>
  <text x="50%" y="${h * 0.94}" text-anchor="middle" fill="${light}" font-family="Georgia, serif" font-size="${Math.max(14, w / 22)}" letter-spacing="3">${label}</text>
</svg>`;
}

const fs = require("fs");
const path = require("path");
const dir = path.join("public", "placeholders");
fs.mkdirSync(dir, { recursive: true });

const products = [
  ["emerald-embroidered-anarkali", "emerald", "ANARKALI"],
  ["maroon-festive-dress", "maroon", "FESTIVE DRESS"],
  ["beige-designer-kurti", "beige", "KURTI"],
  ["green-party-wear-dress", "forest", "PARTY DRESS"],
  ["traditional-embroidered-suit", "maroon", "SUIT"],
  ["premium-silk-saree", "ivory", "SILK SAREE"],
  ["floral-printed-dress", "cream", "FLORAL DRESS"],
  ["designer-lehenga", "maroon", "LEHENGA"],
  ["festive-anarkali", "gold", "FESTIVE"],
  ["elegant-evening-dress", "charcoal", "EVENING"],
  ["ivory-silk-kurti", "ivory", "IVORY KURTI"],
  ["forest-green-saree", "forest", "FOREST SAREE"],
];

for (const [slug, pal, label] of products) {
  const p = PALETTES[pal];
  fs.writeFileSync(path.join(dir, `${slug}-1.svg`), svg(900, 1200, p.bg, p.mid, p.accent, p.light, label));
  fs.writeFileSync(path.join(dir, `${slug}-2.svg`), svg(900, 1200, p.mid, p.bg, p.light, p.accent, label));
}

const cats = [
  ["cat-sarees", "ivory", "SAREES"],
  ["cat-dresses", "forest", "DRESSES"],
  ["cat-kurtis", "beige", "KURTIS"],
  ["cat-lehengas", "maroon", "LEHENGAS"],
  ["cat-suits", "gold", "SUITS"],
  ["cat-party", "charcoal", "PARTY WEAR"],
  ["cat-new", "emerald", "NEW ARRIVALS"],
];
for (const [name, pal, label] of cats) {
  const p = PALETTES[pal];
  fs.writeFileSync(path.join(dir, `${name}.svg`), svg(800, 1000, p.bg, p.mid, p.accent, p.light, label));
}

const p = PALETTES.forest;
fs.writeFileSync(path.join(dir, "hero.svg"), svg(1600, 2000, p.bg, p.mid, p.accent, p.light, "THE HOUSE OF FLORA"));
const o = PALETTES.maroon;
fs.writeFileSync(path.join(dir, "offer-festive.svg"), svg(1200, 1500, o.bg, o.mid, o.accent, o.light, "FESTIVE"));
fs.writeFileSync(path.join(dir, "logo.svg"), svg(400, 400, PALETTES.ivory.bg, PALETTES.forest.bg, PALETTES.gold.bg, PALETTES.forest.accent, "FLORA"));

for (let i = 1; i <= 6; i++) {
  const keys = Object.keys(PALETTES);
  const pal = PALETTES[keys[i % keys.length]];
  fs.writeFileSync(path.join(dir, `gallery-0${i}.svg`), svg(800, 1000 + (i % 2) * 200, pal.bg, pal.mid, pal.accent, pal.light, "GALLERY"));
}

console.log("placeholders written");

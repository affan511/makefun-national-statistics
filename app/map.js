// NusaStat map: a schematic SVG map of Indonesia's island groups, drawn from
// scratch for this site (simplified shapes, not a geographic survey). Each
// island group is clickable and selects its detail panel on the home page.
// No image files, no network — the map is inline SVG.
import { ISLAND_GROUPS } from "./data.js";

const SEA = "#dcebf0";
const LAND = "#2e6f73";
const LAND_HOVER = "#1f5a5e";
const SELECTED = "#c98a12";

// Simplified island outlines in a 660 x 360 box. Shapes are deliberately
// schematic: recognisable at a glance, honest about it (the caption says so).
const SHAPES = {
  Sumatera: { kind: "poly", points: "88,52 118,78 142,128 158,178 148,214 128,196 104,142 84,92", label: [122, 242, "middle"] },
  Kalimantan: { kind: "poly", points: "268,58 330,40 392,52 412,96 402,150 368,188 306,186 272,148 258,100", label: [335, 102, "middle"], light: true },
  Jawa: { kind: "poly", points: "196,222 300,210 392,216 402,230 330,240 220,238", label: [300, 264, "middle"] },
  Sulawesi: { kind: "poly", points: "428,72 462,64 478,92 462,116 478,142 466,176 440,196 428,168 438,136 424,108", label: [452, 224, "middle"] },
  "Bali & Nusa Tenggara": { kind: "rects", rects: [[412, 244, 18, 8], [440, 248, 16, 7], [468, 252, 18, 7], [496, 256, 16, 7]], label: [455, 284, "middle"] },
  "Maluku & Papua": { kind: "mixed", circles: [[500, 96, 5], [522, 120, 4], [542, 88, 5], [508, 142, 4]], poly: "548,168 612,152 652,168 656,206 624,240 566,238 542,206", label: [600, 200, "middle"], light: true },
};

function shareOf(key) {
  const g = ISLAND_GROUPS.find((x) => x.key === key);
  return g ? g.share : null;
}

export function islandMapSVG(selected) {
  let out = `<svg viewBox="0 0 660 300" width="100%" role="group" aria-label="Peta skematik Indonesia — klik gugus pulau untuk melihat rinciannya">`;
  out += `<rect x="0" y="0" width="660" height="300" rx="12" fill="${SEA}"/>`;
  for (const [key, s] of Object.entries(SHAPES)) {
    const isSel = key === selected;
    const fill = isSel ? SELECTED : LAND;
    const share = shareOf(key);
    out += `<g class="isle ${isSel ? "sel" : ""}" data-island="${key}" tabindex="0" role="button" aria-label="${key}, ${share}% penduduk">`;
    if (s.kind === "poly") {
      out += `<polygon points="${s.points}" fill="${fill}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
    } else if (s.kind === "rects") {
      for (const [x, y, w, h] of s.rects) out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="#fff" stroke-width="1.5"/>`;
    } else {
      for (const [cx, cy, r] of s.circles) out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>`;
      out += `<polygon points="${s.poly}" fill="${fill}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
    }
    const [lx, ly, anchor] = s.label;
    const nameFill = s.light ? "#ffffff" : "#16324f";
    const shareFill = s.light ? "#dcebf0" : "#44525e";
    out += `<text x="${lx}" y="${ly}" font-size="13" font-weight="700" fill="${nameFill}" text-anchor="${anchor}">${key}</text>`;
    out += `<text x="${lx}" y="${ly + 15}" font-size="12" fill="${shareFill}" text-anchor="${anchor}">${String(share).replace(".", ",")}% penduduk</text>`;
    out += `</g>`;
  }
  out += `</svg>`;
  return out;
}

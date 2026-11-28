// NusaStat map: an SVG map of Indonesia's island groups, drawn from the real
// coastlines, simplified by hand. Projection is equirectangular over
// longitude 94-142 E and latitude 6 N to 11 S (x = (lon - 94) * 13.75,
// y = (6 - lat) * 15.79) in a 660 x 300 box; each island outline follows the
// actual coastline with points roughly 1-2 degrees apart, so the shapes are
// recognisable as the real islands, not invented blobs. Each island group is
// clickable and selects its detail panel on the home page. No image files,
// no network — the map is inline SVG. Shares on the map are the percent of
// the national population (Ditjen Dukcapil, Semester I 2024); the caption
// under the map card says so.
import { ISLAND_GROUPS } from "./data.js";

const SEA = "#dcebf0";
const LAND = "#2e6f73";
const LAND_HOVER = "#1f5a5e";
const SELECTED = "#c98a12";

// Island outlines in a 660 x 300 box, simplified from the real coastlines.
// label: [x, y, anchor]; rotate: degrees around the label point (Sumatera
// runs diagonally, so its label runs along the island); light: the label
// sits on the land fill, so it is white instead of navy.
const SHAPES = {
  Sumatera: { kind: "poly", points: "18,6 41,24 55,40 69,71 80,87 94,118 110,139 117,150 131,171 138,182 158,188 162,182 158,158 149,134 140,111 131,87 117,63 96,40 69,16 52,8", label: [112, 96, "middle"], rotate: 52, light: true },
  Kalimantan: { kind: "poly", points: "209,66 206,87 217,111 227,126 241,139 261,150 282,158 303,158 323,150 337,118 341,87 330,63 316,47 289,32 254,28 227,40 213,51", label: [275, 98, "middle"], light: true },
  Jawa: { kind: "poly", points: "158,190 172,202 193,202 220,205 241,213 261,208 281,218 282,229 268,232 234,226 206,221 179,218 162,208", label: [220, 214, "middle"], oneLine: true, light: true },
  Sulawesi: { kind: "poly", points: "344,87 364,79 385,74 406,79 410,90 396,103 385,111 399,123 403,134 389,142 378,134 382,155 396,174 382,186 361,183 354,166 350,142 344,118 347,103", label: [358, 135, "middle"], rotate: 90, shareDy: -14, light: true },
  "Bali & Nusa Tenggara": { kind: "rects", rects: [[286, 222, 14, 7], [301, 227, 12, 7], [317, 230, 16, 7], [340, 228, 34, 8], [348, 246, 14, 7], [405, 252, 32, 8]], label: [360, 276, "middle"] },
  Maluku: { kind: "circles", circles: [[461, 82, 5], [474, 111, 4], [488, 134, 5], [468, 150, 4], [447, 166, 4], [502, 103, 4]], label: [472, 188, "middle"] },
  Papua: { kind: "poly", points: "506,107 522,98 543,107 564,118 584,126 605,142 626,158 644,174 646,197 639,221 619,229 598,225 578,205 557,190 536,174 522,150 512,134 507,118", label: [584, 172, "middle"], light: true },
};

function shareOf(key) {
  const g = ISLAND_GROUPS.find((x) => x.key === key);
  return g ? g.share : null;
}

export function islandMapSVG(selected) {
  let out = `<svg viewBox="0 0 660 300" width="100%" role="group" aria-label="Peta Indonesia — klik gugus pulau untuk melihat rinciannya">`;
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
    }
    const [lx, ly, anchor] = s.label;
    const nameFill = s.light ? "#ffffff" : "#16324f";
    const shareFill = s.light ? "#dcebf0" : "#44525e";
    const shareText = `${String(share).replace(".", ",")}%`;
    const shareDy = s.shareDy ?? 14;
    const open = s.rotate ? `<g transform="rotate(${s.rotate} ${lx} ${ly})">` : "";
    const close = s.rotate ? `</g>` : "";
    out += open;
    if (s.oneLine) {
      out += `<text x="${lx}" y="${ly}" font-size="12" font-weight="700" fill="${nameFill}" text-anchor="${anchor}">${key} · ${shareText}</text>`;
    } else {
      out += `<text x="${lx}" y="${ly}" font-size="12" font-weight="700" fill="${nameFill}" text-anchor="${anchor}">${key}</text>`;
      out += `<text x="${lx}" y="${ly + shareDy}" font-size="11" fill="${shareFill}" text-anchor="${anchor}">${shareText}</text>`;
    }
    out += close;
    out += `</g>`;
  }
  out += `</svg>`;
  return out;
}

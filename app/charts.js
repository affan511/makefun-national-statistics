// NusaStat charts: small pure SVG builders. No libraries, no network — the
// SVG is built from the data in data.js and inlined into the page.

const NAVY = "#16324f";
const TEAL = "#0e7c7b";
const AMBER = "#c98a12";
const RUST = "#b4552d";
const GRID = "#e3ddd2";
const INK = "#22303c";
const MUTED = "#6b7680";

function fmt(n, digits = 2) {
  return Number(n).toLocaleString("id-ID", { maximumFractionDigits: digits });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Horizontal bars: [{label, value, suffix, highlight}]
export function hbars(rows, { width = 640, rowH = 34, max = null, unit = "", highlightLast = false } = {}) {
  const top = Math.max(...rows.map((r) => r.value));
  const scale = max ?? top;
  const barX = 150;
  const barW = width - barX - 74;
  const height = rows.length * rowH + 12;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Diagram batang">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (r.value / scale) * barW);
    const fill = r.highlight || (highlightLast && i === rows.length - 1) ? AMBER : i % 2 ? TEAL : NAVY;
    out += `<text x="0" y="${y + 15}" font-size="13" fill="${INK}">${esc(r.label)}</text>`;
    out += `<rect x="${barX}" y="${y}" width="${w}" height="20" rx="3" fill="${fill}"><title>${esc(r.label)}: ${fmt(r.value)}${unit}</title></rect>`;
    out += `<text x="${barX + w + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="${INK}">${fmt(r.value)}${unit}</text>`;
  });
  out += "</svg>";
  return out;
}

// Vertical bars: [{label, value}] with a zero baseline and value labels.
export function vbars(rows, { width = 640, height = 260, unit = "%", min = null, max = null, digits = 2 } = {}) {
  const lo = min ?? Math.min(0, ...rows.map((r) => r.value));
  const hi = max ?? Math.max(...rows.map((r) => r.value));
  const padL = 44, padB = 28, padT = 26;
  const plotW = width - padL - 8;
  const plotH = height - padT - padB;
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const bw = Math.min(46, (plotW / rows.length) * 0.58);
  const step = plotW / rows.length;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Diagram batang tegak">`;
  // gridlines at lo, mid, hi
  [lo, (lo + hi) / 2, hi].forEach((g) => {
    out += `<line x1="${padL}" y1="${y(g)}" x2="${width - 8}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${y(g) + 4}" font-size="11" fill="${MUTED}" text-anchor="end">${fmt(g, digits)}</text>`;
  });
  out += `<line x1="${padL}" y1="${y(0)}" x2="${width - 8}" y2="${y(0)}" stroke="${INK}" stroke-width="1"/>`;
  rows.forEach((r, i) => {
    const cx = padL + step * i + step / 2;
    const v = r.value;
    const top = v >= 0 ? y(v) : y(0);
    const h = Math.abs(y(v) - y(0));
    const fill = v < 0 ? RUST : (r.highlight ? AMBER : TEAL);
    out += `<rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1, h)}" rx="3" fill="${fill}"><title>${r.label}: ${fmt(v, digits)}${unit}</title></rect>`;
    out += `<text x="${cx}" y="${(v >= 0 ? top : top + h) + (v >= 0 ? -6 : 16)}" font-size="12" font-weight="700" fill="${INK}" text-anchor="middle">${fmt(v, digits)}</text>`;
    out += `<text x="${cx}" y="${height - 8}" font-size="12" fill="${MUTED}" text-anchor="middle">${esc(r.label)}</text>`;
  });
  out += "</svg>";
  return out;
}

// Line chart: [{label, value}] with points, value labels and a filled area.
export function lineChart(rows, { width = 640, height = 260, unit = "", digits = 2, min = null, max = null } = {}) {
  const vals = rows.map((r) => r.value);
  const lo = min ?? Math.min(...vals);
  const hi = max ?? Math.max(...vals);
  const padL = 46, padB = 28, padT = 26, padR = 14;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const x = (i) => padL + (i / (rows.length - 1)) * plotW;
  const y = (v) => padT + ((hi - v) / (hi - lo || 1)) * plotH;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Diagram garis">`;
  [lo, (lo + hi) / 2, hi].forEach((g) => {
    out += `<line x1="${padL}" y1="${y(g)}" x2="${width - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 6}" y="${y(g) + 4}" font-size="11" fill="${MUTED}" text-anchor="end">${fmt(g, digits)}</text>`;
  });
  const area = rows.map((r, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(" ");
  out += `<path d="${area} L${x(rows.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${x(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z" fill="${TEAL}" fill-opacity="0.10"/>`;
  out += `<path d="${area}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  rows.forEach((r, i) => {
    out += `<circle cx="${x(i)}" cy="${y(r.value)}" r="4.5" fill="#fff" stroke="${TEAL}" stroke-width="2.5"><title>${r.label}: ${fmt(r.value, digits)}${unit}</title></circle>`;
    const above = i === 0 || i === rows.length - 1;
    const anchor = i === 0 ? "start" : i === rows.length - 1 ? "end" : "middle";
    const lx = i === 0 ? x(i) + 2 : i === rows.length - 1 ? x(i) - 2 : x(i);
    out += `<text x="${lx}" y="${y(r.value) - 10}" font-size="12" font-weight="${above ? 700 : 400}" fill="${INK}" text-anchor="${anchor}">${fmt(r.value, digits)}</text>`;
    out += `<text x="${x(i)}" y="${height - 8}" font-size="12" fill="${MUTED}" text-anchor="middle">${esc(r.label)}</text>`;
  });
  out += "</svg>";
  return out;
}

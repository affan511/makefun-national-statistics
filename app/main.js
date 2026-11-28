// NusaStat router: hash routes, no framework, no network. Every link on the
// site is a real route; the search form sets the hash itself so it works the
// same from a file or a server.
import { homeView, economyView, peopleView, provincesView, provinceView, indicatorsView, sourcesView } from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("header nav a")];
const navToggle = document.getElementById("nav-toggle");

// Close the mobile menu when a nav link is tapped.
navLinks.forEach((a) => a.addEventListener("click", () => { if (navToggle) navToggle.checked = false; }));

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = raw.split("?");
  const segments = pathPart.split("/").filter(Boolean);
  return { segments, params: new URLSearchParams(queryPart || "") };
}

function render() {
  const { segments, params } = parseHash();
  const [first, second] = segments;
  let html;
  let section = "";
  if (!first) { html = homeView(params); section = "home"; }
  else if (first === "economy") { html = economyView(); section = "economy"; }
  else if (first === "people") { html = peopleView(); section = "people"; }
  else if (first === "provinces") { html = provincesView(params); section = "provinces"; }
  else if (first === "province") { html = provinceView(second || ""); section = "provinces"; }
  else if (first === "indicators") { html = indicatorsView(params); section = "indicators"; }
  else if (first === "sources") { html = sourcesView(); section = "sources"; }
  else {
    html = `<div class="page-head"><h1>Halaman tidak ditemukan</h1><p class="lede">Tautan ini tidak mengarah ke halaman mana pun di NusaStat. <a href="#/">Kembali ke beranda</a>.</p></div>`;
    section = "";
  }
  app.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle("on", a.dataset.section === section));
  window.scrollTo(0, 0);
}

// The province and indicator search forms: set the hash from the input
// instead of relying on the browser's form submission, so they behave
// identically everywhere.
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (form.id === "prov-search" || form.id === "ind-search") {
    e.preventDefault();
    const q = new FormData(form).get("q") || "";
    const params = new URLSearchParams();
    if (String(q).trim()) params.set("q", String(q).trim());
    // Keep the current group/island filter when searching from that page.
    const here = parseHash();
    if (form.id === "prov-search" && here.params.get("island")) params.set("island", here.params.get("island"));
    if (form.id === "ind-search" && here.params.get("group")) params.set("group", here.params.get("group"));
    const base = form.id === "prov-search" ? "#/provinces" : "#/indicators";
    location.hash = `${base}${params.toString() ? `?${params}` : ""}`;
  }
});

// The schematic map: clicking (or Enter/Space on) an island group selects its
// detail panel by putting the island in the home hash.
function selectIsland(key) {
  const params = new URLSearchParams();
  if (key && key !== "Jawa") params.set("island", key);
  location.hash = `#/${params.toString() ? `?${params}` : ""}`;
}
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-island]");
  if (g) selectIsland(g.dataset.island);
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-island]")) {
    e.preventDefault();
    selectIsland(e.target.dataset.island);
  }
});

window.addEventListener("hashchange", render);
render();

// NusaStat views: each route renders into #app. All controls are real links,
// buttons or inputs wired to the hash router in main.js — nothing decorative.
import { COUNTRY, ECONOMY, PEOPLE, PROVINCES, SOURCES, RELEASES, ISLAND_GROUPS, INDICATORS } from "./data.js";
import { hbars, vbars, lineChart } from "./charts.js";
import { islandMapSVG } from "./map.js";

const id = (n) => Number(n).toLocaleString("id-ID");
const id1 = (n) => Number(n).toLocaleString("id-ID", { maximumFractionDigits: 1 });
const pct = (n) => `${String(n).replace(".", ",")}%`;
const NATIONAL = 281603.8; // thousand people, BPS 2024

function kpi(value, label, sub) {
  return `<div class="kpi"><div class="kpi-v">${value}</div><div class="kpi-l">${label}</div><div class="kpi-s">${sub}</div></div>`;
}

function card(title, sub, body, extra = "", src = "") {
  return `<section class="card ${extra}"><h2>${title}</h2>${sub ? `<p class="card-sub">${sub}</p>` : ""}${body}${src ? `<p class="src">Sumber: ${src}</p>` : ""}</section>`;
}

function mapCard(selectedKey) {
  const g = ISLAND_GROUPS.find((x) => x.key === selectedKey) || ISLAND_GROUPS[0];
  const provs = PROVINCES.filter((p) => p.island === g.key);
  const people = g.people ? `${g.people.toLocaleString("id-ID")} jiwa` : "—";
  return card("Peta Indonesia — klik gugus pulau", "Garis pantai disederhanakan dari bentuk sebenarnya. Angka di peta adalah pangsa penduduk nasional tiap pulau (Ditjen Dukcapil, Semester I 2024). Klik sebuah gugus pulau untuk melihat rinciannya di bawah peta.", `
    <div class="map-wrap">${islandMapSVG(g.key)}</div>
    <div class="map-panel">
      <div class="map-panel-head"><b>${g.key}</b><span>${String(g.share).replace(".", ",")}% penduduk nasional</span></div>
      <p>${g.note}</p>
      <p><b>Penduduk:</b> ${people}${g.computed ? " (sisa hitung dari total nasional)" : ""} · <b>Pangsa:</b> ${String(g.share).replace(".", ",")}%</p>
      ${provs.length ? `<p><b>Provinsi terbesar di gugus ini:</b> ${provs.map((p) => `<a href="#/province/${p.slug}">${p.name}</a> (${(p.pop / 1000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt)`).join(", ")}</p>` : `<p>Tidak ada provinsi dari gugus ini dalam daftar 12 terbesar.</p>`}
      <p class="src">Sumber: ${g.source}</p>
    </div>`, "", "");
}

function hero() {
  return `<div class="hero">
    <p class="eyebrow">Portal statistik resmi · Tahun acuan 2024</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, dan pembangunan manusia — angka resmi Badan Pusat
    Statistik (BPS) dan sumber resmi lainnya, disusun agar mudah dijelajahi.
    Semua angka di halaman ini bisa dilacak ke sumbernya di
    <a href="#/sources">Metodologi &amp; Sumber</a>.</p>
    <div class="hero-facts">
      <span><b>${id(COUNTRY.population)}</b> jiwa</span>
      <span><b>${id(COUNTRY.provinces)}</b> provinsi</span>
      <span><b>${id(COUNTRY.islands)}</b> pulau</span>
      <span><b>1,89 jt</b> km² daratan</span>
      <span><b>IPM ${String(PEOPLE.hdi2024.index).replace(".", ",")}</b> (Tinggi)</span>
    </div>
  </div>`;
}

export function homeView(params) {
  const pvMode = params.get("pv") === "share" ? "share" : "abs";
  const top5 = [...PROVINCES].slice(0, 5);
  const provRows = top5.map((p) => ({
    label: p.name,
    value: pvMode === "share" ? +((p.pop / NATIONAL) * 100).toFixed(2) : +(p.pop / 1000).toFixed(1),
  }));
  const islandRows = PEOPLE.islandShares.map((s) => ({ label: s.island, value: s.share }));
  const selectedIsland = params.get("island") || "Jawa";
  return `${hero()}
  ${mapCard(ISLAND_GROUPS.some((g) => g.key === selectedIsland) ? selectedIsland : "Jawa")}
  <div class="kpis">
    ${kpi("281,6 jt", "Penduduk", "Pertengahan 2024 · +1,11%")}
    ${kpi("Rp22.139 T", "PDB nominal", "2024 · ADHB")}
    ${kpi("5,03%", "Pertumbuhan ekonomi", "2024 · ctc")}
    ${kpi("1,57%", "Inflasi (yoy)", "Des 2024")}
    ${kpi("4,91%", "Pengangguran terbuka", "Agu 2024")}
    ${kpi("8,57%", "Penduduk miskin", "Sep 2024 · 24,06 jt jiwa")}
  </div>
  <div class="grid2">
    ${card("Pertumbuhan ekonomi, 2019–2024", "PDB tumbuh di atas 5% tiga tahun beruntun; 2020 terkontraksi karena pandemi. Tiap titik adalah angka setahun penuh — 2024: 5,03%; 5,02% adalah laju Q4 2024 (yoy), ukuran triwulanan yang berbeda.", lineChart(ECONOMY.growth.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, rilis PDB Triwulan IV-2024")}
    ${card("Inflasi, 2019–2024", "Inflasi Desember year-on-year. Puncaknya 5,51% pada 2022, terendah 1,57% pada 2024.", vbars(ECONOMY.inflation.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, rilis inflasi 2 Jan 2025")}
  </div>
  <div class="grid2">
    ${card("Provinsi terpadat penduduknya", "Lima provinsi terbesar, pertengahan 2024. <a href=\"#/provinces\">Lihat semua 12 provinsi →</a>", `
      <div class="toggle" role="group" aria-label="Satuan diagram">
        <a class="${pvMode === "abs" ? "on" : ""}" href="#/?pv=abs">Juta jiwa</a>
        <a class="${pvMode === "share" ? "on" : ""}" href="#/?pv=share">% nasional</a>
      </div>
      ${hbars(provRows, { unit: pvMode === "share" ? "%" : " jt" })}`, "", "BPS, Proyeksi Penduduk Interim 2020–2023")}
    ${card("Di mana penduduk tinggal", "Sebaran penduduk menurut gugus pulau (Ditjen Dukcapil, Semester I 2024). Jawa menampung 55,93% penduduk.", hbars(islandRows, { unit: "%" }), "", "Ditjen Dukcapil Kemendagri, Semester I 2024")}
  </div>
  ${card("Rilis terbaru", "Pengumuman angka resmi yang menjadi dasar halaman ini.", `<ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-tag">${r.tag}</span><span>${r.title}</span></li>`).join("")}</ul>`)}
  <p class="footnote">Angka pada halaman ini memakai tahun acuan 2024, tahun lengkap terbaru
  yang dirilis BPS. Selisih kecil antar sumber (mis. BPS vs Dukcapil) dijelaskan di
  <a href="#/sources">Metodologi &amp; Sumber</a>.</p>`;
}

export function economyView() {
  return `<div class="page-head"><h1>Ekonomi</h1><p class="lede">PDB, pertumbuhan, harga, dan struktur ekonomi Indonesia.</p></div>
  <div class="kpis">
    ${kpi("Rp22.139 T", "PDB nominal 2024", "Naik dari Rp20.892 T (2023)")}
    ${kpi("5,03%", "Pertumbuhan 2024", "Q4 2024 tumbuh 5,02% (yoy)")}
    ${kpi("Rp78,62 jt", "PDB per kapita", "≈ US$4.960 per tahun")}
    ${kpi("1,57%", "Inflasi 2024", "Terendah sejak 1998")}
    ${kpi("38,9%", "Rasio utang / PDB", "Sep 2024")}
    ${kpi("4,94%", "Konsumsi rumah tangga", "≈ 54% dari PDB")}
  </div>
  <div class="grid2">
    ${card("Pertumbuhan ekonomi, 2019–2024", "Persen per tahun penuh (ctc). Kontraksi 2020 (−2,07%) lalu pulih di atas 5% sejak 2022. Tiap titik adalah angka setahun penuh — 2024: 5,03%; 5,02% adalah laju Q4 2024 (yoy), ukuran triwulanan yang berbeda.", lineChart(ECONOMY.growth.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, rilis PDB Triwulan IV-2024")}
    ${card("Inflasi, 2019–2024", "Persen, Desember year-on-year.", vbars(ECONOMY.inflation.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, rilis inflasi 2 Jan 2025")}
  </div>
  ${card("PDB nominal, 2016–2024", "Rp triliun, atas dasar harga berlaku. PDB nyaris dua kali lipat dalam sembilan tahun — Rp12.401,7 triliun (2016) menjadi Rp22.139,0 triliun (2024). Dalam dolar AS: US$1.396,3 miliar (2024, Bank Dunia).", lineChart(ECONOMY.nominalGdp.map((d) => ({ label: String(d.year), value: d.value })), { unit: " T", digits: 0, min: 10000, max: 24000 }), "", "BPS, via Indonesia Investments (silang-cek FRED/IMF); dolar AS: World Bank WDI")}
  ${card("Membaca angka 2024", "Apa yang mendorong ekonomi tahun 2024.", `<ul class="bullets">
    <li><b>PDB nominal Rp22.138,96 triliun</b> (atas dasar harga berlaku) dan <b>Rp12.920,28 triliun</b> atas dasar harga konstan 2010.</li>
    <li><b>Konsumsi rumah tangga</b> tumbuh 4,94% dan menyumbang sekitar 54% PDB — penopang utama pertumbuhan.</li>
    <li><b>Inflasi 1,57%</b> berada di batas bawah sasaran 2,5±1%, didukung harga pangan dan energi yang terkendali.</li>
    <li><b>Rasio utang pemerintah 38,9% terhadap PDB</b> (September 2024) — di bawah batas aman 60%.</li>
    <li><b>PDB per kapita Rp78,62 juta (≈ US$4.960)</b>, naik dari tahun sebelumnya seiring PDB yang membesar.</li>
  </ul>`)}
  <p class="footnote">Sumber: BPS, rilis PDB Triwulan IV-2024 (5 Feb 2025) dan rilis inflasi
  (2 Jan 2025). Rincian sumber di <a href="#/sources">Metodologi &amp; Sumber</a>.</p>`;
}

export function peopleView() {
  return `<div class="page-head"><h1>Penduduk &amp; Pembangunan</h1><p class="lede">Berapa banyak kita, di mana kita tinggal, dan bagaimana kualitas hidup kita.</p></div>
  <div class="kpis">
    ${kpi("281,6 jt", "Penduduk 2024", "Sensus 2020: 270,2 jt")}
    ${kpi("75,02", "IPM 2024", "Kategori Tinggi · naik 0,63 poin")}
    ${kpi("74,15 thn", "Umur harapan hidup", "Naik 0,22 tahun dari 2023")}
    ${kpi("13,21 thn", "Harapan lama sekolah", "Setara diploma")}
    ${kpi("8,85 thn", "Rata-rata lama sekolah", "Penduduk 25 tahun ke atas")}
    ${kpi("Rp1,03 jt/bln", "Pengeluaran riil/kapita", "Rp12,341 juta per tahun")}
  </div>
  <div class="grid2">
    ${card("Jumlah penduduk, 2020–2024", "Juta jiwa, pertengahan tahun (2020: hasil Sensus Penduduk).", lineChart(PEOPLE.populationSeries.map((d) => ({ label: String(d.year), value: d.value })), { unit: " jt", digits: 1, min: 260, max: 285 }), "", "BPS, SP2020 & Proyeksi 2020–2050")}
    ${card("Indeks Pembangunan Manusia, 2020–2024", "IPM naik setiap tahun; 2024 menembus 75,02.", lineChart(PEOPLE.hdi.map((d) => ({ label: String(d.year), value: d.value })), { unit: "", digits: 2, min: 72, max: 76 }), "", "BPS, publikasi IPM 2024")}
  </div>
  <div class="grid2">
    ${card("Penduduk miskin, 2019–2024", "Persen, September. Turun ke 8,57% pada 2024 — 24,06 juta jiwa.", vbars(PEOPLE.poverty.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, Profil Kemiskinan Sep 2024")}
    ${card("Pengangguran terbuka, 2019–2024", "Persen, Agustus. Puncak pandemi 7,07% (2020), turun ke 4,91% (2024).", vbars(PEOPLE.unemployment.map((d) => ({ label: String(d.year), value: d.value })), { unit: "%" }), "", "BPS, Sakernas Agustus")}
  </div>
  ${card("Ketenagakerjaan, Agustus 2024", "Siapa yang bekerja dan siapa yang mencari kerja.", `<ul class="bullets">
    <li><b>144,64 juta orang bekerja</b> — bertambah 4,79 juta dari Agustus 2023.</li>
    <li><b>7,47 juta orang menganggur</b> — berkurang 0,39 juta dari Agustus 2023.</li>
    <li><b>TPAK 70,63%</b> — persentase angkatan kerja dari penduduk usia kerja.</li>
    <li><b>TPT Februari 2024: 4,82%</b> — sedikit lebih rendah dari Agustus (4,91%).</li>
  </ul>`, "", "BPS, Sakernas Agustus 2024")}
  ${card("Komponen IPM 2024", "Empat komponen penyusun Indeks Pembangunan Manusia.", `<table class="tbl"><thead><tr><th>Komponen</th><th>Nilai 2024</th><th>Perubahan dari 2023</th></tr></thead><tbody>
    <tr><td>Umur harapan hidup saat lahir</td><td>74,15 tahun</td><td>+0,22 tahun</td></tr>
    <tr><td>Harapan lama sekolah</td><td>13,21 tahun</td><td>+0,06 tahun</td></tr>
    <tr><td>Rata-rata lama sekolah</td><td>8,85 tahun</td><td>+0,08 tahun</td></tr>
    <tr><td>Pengeluaran riil per kapita (disesuaikan)</td><td>Rp12,341 juta/tahun</td><td>+Rp442 ribu (+3,71%)</td></tr>
  </tbody></table>`)}
  <p class="footnote">Sumber: BPS — Proyeksi Penduduk 2020–2050, Sakernas Agustus,
  publikasi IPM 2024 (15 Nov 2024). Rincian di <a href="#/sources">Metodologi &amp; Sumber</a>.</p>`;
}

const ISLANDS = ["Semua", "Jawa", "Sumatera", "Sulawesi", "Kalimantan"];

export function provincesView(params) {
  const q = (params.get("q") || "").toLowerCase();
  const sort = params.get("sort") || "pop";
  const island = params.get("island") || "Semua";
  let rows = PROVINCES.filter((p) => (island === "Semua" || p.island === island) && (!q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q)));
  if (sort === "name") rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, "id"));
  else if (sort === "density") rows = [...rows].sort((a, b) => (b.density ?? -1) - (a.density ?? -1));
  else rows = [...rows].sort((a, b) => b.pop - a.pop);
  const qs = (extra) => {
    const p = new URLSearchParams(params);
    Object.entries(extra).forEach(([k, v]) => p.set(k, v));
    return `#/provinces?${p.toString()}`;
  };
  const chips = ISLANDS.map((is) => `<a class="chip ${island === is ? "on" : ""}" href="${qs({ island: is })}">${is}</a>`).join("");
  const sortLink = (key, label) => `<a class="${sort === key ? "on" : ""}" href="${qs({ sort: key })}">${label}</a>`;
  return `<div class="page-head"><h1>12 Provinsi Terbesar — dari 38 provinsi</h1><p class="lede">12 provinsi dengan penduduk terbanyak, pertengahan 2024 (BPS). Cari, saring menurut pulau, atau urutkan.</p></div>
  <div class="controls">
    <form id="prov-search" action="#/provinces" method="get">
      <input type="search" name="q" value="${params.get("q") || ""}" placeholder="Cari provinsi… (mis. Jawa)" aria-label="Cari provinsi">
      <button type="submit">Cari</button>
    </form>
    <div class="chips" role="group" aria-label="Saring menurut pulau">${chips}</div>
    <div class="sorts">Urutkan: ${sortLink("pop", "Penduduk")} · ${sortLink("density", "Kepadatan")} · ${sortLink("name", "Nama")}</div>
  </div>
  <p class="count">${rows.length} dari 38 provinsi ditampilkan${q ? ` untuk “${params.get("q")}”` : ""}${island !== "Semua" ? ` di ${island}` : ""}.</p>
  ${rows.length ? `<div class="tbl-wrap"><table class="tbl tbl-prov">
    <thead><tr><th>#</th><th>Provinsi</th><th>Pulau</th><th>Penduduk 2024</th><th>% nasional</th><th>Kepadatan (jiwa/km²)</th></tr></thead>
    <tbody>${rows.map((p, i) => `<tr>
      <td>${i + 1}</td>
      <td><a href="#/province/${p.slug}"><b>${p.name}</b></a></td>
      <td>${p.island}</td>
      <td>${id(p.pop * 1000)}</td>
      <td>${String(((p.pop / NATIONAL) * 100).toFixed(2)).replace(".", ",")}%</td>
      <td>${p.density ? id(p.density) : "—"}</td>
    </tr>`).join("")}</tbody></table></div>` : `<p class="empty">Tidak ada provinsi yang cocok. <a href="#/provinces">Tampilkan semua</a>.</p>`}
  <p class="footnote">Daftar ini memuat 12 provinsi terbesar — angka untuk 26 provinsi
  lainnya tidak ditampilkan agar tidak ada angka yang tidak terverifikasi.
  Sumber: BPS, Proyeksi Penduduk Interim 2020–2023.</p>`;
}

export function provinceView(slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) return `<div class="page-head"><h1>Provinsi tidak ditemukan</h1><p class="lede">Provinsi ini tidak ada dalam daftar 12 terbesar. <a href="#/provinces">Kembali ke daftar provinsi</a>.</p></div>`;
  const rank = PROVINCES.findIndex((x) => x.slug === slug) + 1;
  const share = (p.pop / NATIONAL) * 100;
  const same = PROVINCES.filter((x) => x.island === p.island && x.slug !== slug);
  return `<div class="page-head"><p class="crumb"><a href="#/provinces">← Semua provinsi</a></p><h1>${p.name}</h1><p class="lede">${p.fact}</p></div>
  <div class="kpis">
    ${kpi(`${id(p.pop * 1000)}`, "Penduduk 2024", `Peringkat #${rank} nasional`)}
    ${kpi(`${String(share.toFixed(2)).replace(".", ",")}%`, "Pangsa nasional", "Dari 281,6 juta jiwa")}
    ${kpi(p.density ? id(p.density) : "—", "Kepadatan", p.density ? "Jiwa per km² (2024)" : "Tidak diterbitkan BPS")}
    ${kpi(p.growth ? `${String(p.growth).replace(".", ",")}%` : "—", "Laju pertumbuhan", p.growth ? "Penduduk 2024" : "Tidak diterbitkan BPS")}
  </div>
  ${card("Pangsa terhadap penduduk nasional", "Batang menunjukkan penduduk provinsi ini dibanding total nasional.", hbars([{ label: p.name, value: +share.toFixed(2), highlight: true }, { label: "Seluruh Indonesia", value: 100 }], { unit: "%" }))}
  ${same.length ? card(`Provinsi lain di ${p.island}`, "Juga masuk 12 besar.", `<ul class="linklist">${same.map((s) => `<li><a href="#/province/${s.slug}">${s.name}</a> — ${id(s.pop * 1000)} jiwa</li>`).join("")}</ul>`) : ""}
  <p class="footnote">Sumber: BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan
  tahun 2024). Kepadatan dan laju pertumbuhan hanya ditampilkan bila BPS
  menerbitkannya untuk provinsi ini.</p>`;
}

const IND_GROUPS = ["Semua", "Kependudukan", "Wilayah", "Ekonomi", "Harga", "Ketenagakerjaan", "Kemiskinan", "Pembangunan"];

export function indicatorsView(params) {
  const q = (params.get("q") || "").toLowerCase();
  const group = params.get("group") || "Semua";
  const rows = INDICATORS.filter((r) => (group === "Semua" || r.group === group) && (!q || `${r.name} ${r.value} ${r.source} ${r.group}`.toLowerCase().includes(q)));
  const qs = (extra) => {
    const p = new URLSearchParams(params);
    Object.entries(extra).forEach(([k, v]) => p.set(k, v));
    return `#/indicators?${p.toString()}`;
  };
  const chips = IND_GROUPS.map((g) => `<a class="chip ${group === g ? "on" : ""}" href="${qs({ group: g })}">${g}</a>`).join("");
  return `<div class="page-head"><h1>Indikator</h1><p class="lede">49 indikator resmi Indonesia dalam satu daftar — tiap baris membawa nilainya, tahunnya, dan sumbernya. Cari atau saring menurut kelompok.</p></div>
  <div class="controls">
    <form id="ind-search" action="#/indicators" method="get">
      <input type="search" name="q" value="${params.get("q") || ""}" placeholder="Cari indikator… (mis. inflasi, IPM, PDB)" aria-label="Cari indikator">
      <button type="submit">Cari</button>
    </form>
    <div class="chips" role="group" aria-label="Saring menurut kelompok">${chips}</div>
  </div>
  <p class="count">${rows.length} dari 49 indikator ditampilkan${q ? ` untuk “${params.get("q")}”` : ""}${group !== "Semua" ? ` · kelompok ${group}` : ""}.</p>
  ${rows.length ? `<div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Indikator</th><th>Nilai</th><th>Tahun</th><th>Sumber</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td><b>${r.name}</b><br><span class="muted">${r.group}</span></td><td>${r.value}</td><td>${r.year}</td><td>${r.source}</td></tr>`).join("")}</tbody></table></div>` : `<p class="empty">Tidak ada indikator yang cocok. <a href="#/indicators">Tampilkan semua</a>.</p>`}
  <p class="footnote">Semua nilai memakai tahun acuan 2024 kecuali disebut lain.
  Rincian lengkap tiap sumber ada di <a href="#/sources">Metodologi &amp; Sumber</a>.</p>`;
}

export function sourcesView() {
  return `<div class="page-head"><h1>Metodologi &amp; Sumber</h1><p class="lede">Dari mana setiap angka di situs ini berasal, dan bagaimana kami memperlakukannya.</p></div>
  ${card("Cara membaca situs ini", "", `<ul class="bullets">
    <li><b>Tahun acuan 2024.</b> Semua angka utama memakai 2024, tahun lengkap terbaru yang dirilis BPS saat situs ini dibuat (28 Nov 2026).</li>
    <li><b>Tidak ada angka karangan.</b> Setiap angka dikutip dari publikasi atau rilis resmi yang tercantum di bawah. Yang kami hitung sendiri hanya pangsa (%) dari total yang diterbitkan — dan itu ditandai "dihitung".</li>
    <li><b>Dua sumber penduduk.</b> BPS (proyeksi pertengahan tahun, 281,6 juta) dan Ditjen Dukcapil (data administrasi Semester I 2024, 282,5 juta) memakai metode berbeda, jadi totalnya sedikit berbeda. Tabel provinsi memakai BPS; sebaran pulau memakai Dukcapil — masing-masing diberi label.</li>
    <li><b>Provinsi.</b> Hanya 12 provinsi terbesar yang ditampilkan, karena hanya untuk merekalah kami memverifikasi angka 2024 dari publikasi BPS. Menampilkan 26 sisanya tanpa verifikasi berarti menebak angka.</li>
    <li><b>Deret waktu.</b> Tahun pada setiap diagram adalah tahun rilis data (mis. inflasi Desember year-on-year; pengangguran Agustus; kemiskinan September).</li>
  </ul>`)}
  ${card("Daftar sumber", "Setiap angka di situs ini merujuk ke salah satu baris berikut.", `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Angka</th><th>Sumber</th><th>Catatan</th></tr></thead><tbody>
    ${SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td><td>${s.note}</td></tr>`).join("")}
  </tbody></table></div>`)}
  <p class="footnote">NusaStat adalah situs independen yang menyusun ulang angka resmi
  agar mudah dijelajahi. Situs ini bukan publikasi BPS dan tidak berafiliasi
  dengan BPS atau pemerintah Indonesia.</p>`;
}

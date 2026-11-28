// NusaStat data: every figure below was read from the named official source
// (BPS — Badan Pusat Statistik — unless stated) on 28 Nov 2026. Reference
// year is 2024, the latest complete year published by BPS. Nothing here is
// estimated by us except the shares marked "computed", which are plain
// arithmetic from the published totals shown beside them.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "Angka resmi Indonesia, dijelajahi.",
  referenceYear: 2024,
  population: 281603800,
  populationGrowth: 1.11, // percent, 2024
  landAreaKm2: 1890180, // Kemendagri / BIG 2024
  islands: 17380, // BIG, Gazeter Republik Indonesia 2024
  provinces: 38,
  regencies: 416,
  cities: 98,
};

export const ECONOMY = {
  gdpNominalTrillionRp: 22138.96, // PDB ADHB 2024
  gdpConstantTrillionRp: 12920.28, // PDB ADHK 2010, 2024
  gdpNominalPrevTrillionRp: 20892, // 2023
  gdpGrowth: 5.03, // 2024, ctc
  gdpPerCapitaRp: 78620000, // Rp78,62 juta
  gdpPerCapitaUsd: 4960.33,
  consumptionGrowth: 4.94, // household consumption, 2024
  consumptionShare: 54, // percent of GDP, approx
  debtRatio: 38.9, // percent of GDP, Sep 2024
  q4Growth: 5.02, // Q4 2024, yoy
  gdpUsd2024: 1396.3, // US$ billion, World Bank WDI
  gniPerCapitaAtlas2023: 4810, // US$, World Bank Atlas method
  // nominal GDP (ADHB), Rp trillion (BPS)
  nominalGdp: [
    { year: 2016, value: 12401.7 },
    { year: 2017, value: 13589.8 },
    { year: 2018, value: 14838.7 },
    { year: 2019, value: 15832.6 },
    { year: 2020, value: 15443.4 },
    { year: 2021, value: 16976.7 },
    { year: 2022, value: 19588.5 },
    { year: 2023, value: 20892.3 },
    { year: 2024, value: 22139.0 },
  ],
  // annual series, percent
  growth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
  inflation: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
};

export const PEOPLE = {
  // mid-year population, millions (BPS)
  populationSeries: [
    { year: 2020, value: 270.2 }, // Sensus Penduduk 2020
    { year: 2022, value: 275.77 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
  ],
  // open unemployment rate, August, percent (BPS)
  unemployment: [
    { year: 2019, value: 5.28 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.45 },
    { year: 2024, value: 4.91 },
  ],
  // poverty rate, September, percent (BPS)
  poverty: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 9.78 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],
  poorPeople2024: 24.06, // million people, Sep 2024
  poorMar2024: { rate: 9.03, people: 25.22, urban: 7.09, rural: 11.79, line: 582932, gini: 0.379 }, // BPS, Mar 2024
  employedAug2024: 144.64, // million people (BPS Sakernas)
  unemployedAug2024: 7.47, // million people
  laborParticipation: 70.63, // TPAK, percent, Aug 2024
  tptFeb2024: 4.82, // percent, Feb 2024
  // Human Development Index (BPS)
  hdi: [
    { year: 2020, value: 72.81 },
    { year: 2021, value: 73.16 },
    { year: 2022, value: 73.37 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
  ],
  hdi2024: {
    index: 75.02,
    category: "Tinggi",
    lifeExpectancy: 74.15, // years
    expectedSchooling: 13.21, // years
    meanSchooling: 8.85, // years
    expenditurePerCapita: 12341000, // Rp/year, adjusted
  },
  // population share by island group, percent (Ditjen Dukcapil, Semester I 2024,
  // total 282,477,584 people; Maluku 1,17% and Papua 2,00% per the same release)
  islandShares: [
    { island: "Jawa", share: 55.93, people: 157393610 },
    { island: "Sumatera", share: 21.81, people: 61583691 },
    { island: "Sulawesi", share: 7.36, people: 20783350 },
    { island: "Kalimantan", share: 6.18, people: 17454078 },
    { island: "Bali & Nusa Tenggara", share: 5.56, people: 15711214 },
    { island: "Papua", share: 2.0, people: 5649552 },
    { island: "Maluku", share: 1.17, people: 3084148 },
  ],
};

// 12 largest provinces by mid-year 2024 population (BPS, Proyeksi Penduduk
// Interim 2020-2023). Population in thousands; density in people/km2 (BPS
// 2024) where published; growth in percent (BPS 2024) where published.
export const PROVINCES = [
  { slug: "jawa-barat", name: "Jawa Barat", island: "Jawa", pop: 50345.2, density: 1359, growth: 1.13, fact: "Provinsi dengan penduduk terbanyak di Indonesia — 17,88% dari total nasional." },
  { slug: "jawa-timur", name: "Jawa Timur", island: "Jawa", pop: 41814.5, density: 870, growth: 0.75, fact: "Provinsi terbanyak kedua; pusatnya Kota Surabaya." },
  { slug: "jawa-tengah", name: "Jawa Tengah", island: "Jawa", pop: 37892.3, density: 1104, growth: 0.99, fact: "Provinsi terbanyak ketiga; pusatnya Kota Semarang." },
  { slug: "sumatera-utara", name: "Sumatera Utara", island: "Sumatera", pop: 15588.5, density: 215, growth: null, fact: "Provinsi terbanyak di luar Pulau Jawa." },
  { slug: "banten", name: "Banten", island: "Jawa", pop: 12431.4, density: 1329, growth: null, fact: "Provinsi terbanyak kelima di Indonesia." },
  { slug: "dki-jakarta", name: "DKI Jakarta", island: "Jawa", pop: 10684.9, density: 16165, growth: 0.31, fact: "Provinsi terpadat di Indonesia — 16.165 jiwa per km² — dan ibu kota negara." },
  { slug: "sulawesi-selatan", name: "Sulawesi Selatan", island: "Sulawesi", pop: 9463.4, density: 209, growth: null, fact: "Provinsi terbanyak di Pulau Sulawesi; pusatnya Kota Makassar." },
  { slug: "lampung", name: "Lampung", island: "Sumatera", pop: 9419.6, density: 281, growth: null, fact: "Provinsi di ujung selatan Pulau Sumatera." },
  { slug: "sumatera-selatan", name: "Sumatera Selatan", island: "Sumatera", pop: 8837.3, density: 102, growth: null, fact: "Provinsi di Pulau Sumatera; pusatnya Kota Palembang." },
  { slug: "riau", name: "Riau", island: "Sumatera", pop: 6728.1, density: null, growth: null, fact: "Provinsi di pesisir timur Pulau Sumatera." },
  { slug: "sumatera-barat", name: "Sumatera Barat", island: "Sumatera", pop: 5836.2, density: 139, growth: null, fact: "Provinsi di pesisir barat Pulau Sumatera; pusatnya Kota Padang." },
  { slug: "kalimantan-barat", name: "Kalimantan Barat", island: "Kalimantan", pop: 5695.5, density: 39, growth: null, fact: "Provinsi terbanyak di Pulau Kalimantan; pusatnya Kota Pontianak." },
];

export const ISLAND_GROUPS = [
  { key: "Jawa", share: 55.93, people: 157393610, note: "Pulau terpadat: 6 provinsi, termasuk 3 provinsi terbesar di Indonesia.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Sumatera", share: 21.81, people: 61583691, note: "Pulau terbesar kedua menurut penduduk; 10 provinsi.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Kalimantan", share: 6.18, people: 17454078, note: "Pulau terbesar menurut luas; 5 provinsi.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Sulawesi", share: 7.36, people: 20783350, note: "6 provinsi; pusatnya Makassar.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Bali & Nusa Tenggara", share: 5.56, people: 15711214, note: "3 provinsi: Bali, NTB, NTT.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Papua", share: 2.0, people: 5649552, note: "6 provinsi di Pulau Papua.", source: "Ditjen Dukcapil, Semester I 2024" },
  { key: "Maluku", share: 1.17, people: 3084148, note: "2 provinsi: Maluku dan Maluku Utara.", source: "Ditjen Dukcapil, Semester I 2024" },
];

// 42 sourced indicators — the full index behind every page of this site.
// Each row: group, indicator, value (as printed), year, source (short).
export const INDICATORS = [
  { group: "Kependudukan", name: "Jumlah penduduk", value: "281,6 juta jiwa", year: "2024", source: "BPS" },
  { group: "Kependudukan", name: "Laju pertumbuhan penduduk", value: "1,11%", year: "2024", source: "BPS" },
  { group: "Kependudukan", name: "Jumlah penduduk 2023", value: "278,7 juta jiwa", year: "2023", source: "BPS" },
  { group: "Kependudukan", name: "Jumlah penduduk 2022", value: "275,8 juta jiwa", year: "2022", source: "BPS" },
  { group: "Kependudukan", name: "Jumlah penduduk (Sensus)", value: "270,2 juta jiwa", year: "2020", source: "BPS, SP2020" },
  { group: "Kependudukan", name: "Penduduk Pulau Jawa", value: "157,4 juta jiwa (55,93%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Pulau Sumatera", value: "61,6 juta jiwa (21,81%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Pulau Sulawesi", value: "20,8 juta jiwa (7,36%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Pulau Kalimantan", value: "17,5 juta jiwa (6,18%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Bali & Nusa Tenggara", value: "15,7 juta jiwa (5,56%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Pulau Papua", value: "5,6 juta jiwa (2,00%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Penduduk Pulau Maluku", value: "3,1 juta jiwa (1,17%)", year: "2024", source: "Ditjen Dukcapil" },
  { group: "Kependudukan", name: "Provinsi terbanyak: Jawa Barat", value: "50.345.200 jiwa", year: "2024", source: "BPS" },
  { group: "Kependudukan", name: "Provinsi terpadat: DKI Jakarta", value: "16.165 jiwa/km²", year: "2024", source: "BPS" },
  { group: "Wilayah", name: "Luas daratan", value: "1.890.180 km²", year: "2024", source: "Kemendagri / BIG" },
  { group: "Wilayah", name: "Jumlah pulau", value: "17.380", year: "2024", source: "BIG" },
  { group: "Wilayah", name: "Jumlah provinsi", value: "38", year: "2024", source: "Kemendagri" },
  { group: "Wilayah", name: "Jumlah kabupaten/kota", value: "514 (416 + 98)", year: "2024", source: "Kemendagri" },
  { group: "Ekonomi", name: "PDB nominal (ADHB)", value: "Rp22.138,96 triliun", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "PDB harga konstan 2010", value: "Rp12.920,28 triliun", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "PDB nominal 2023", value: "Rp20.892,3 triliun", year: "2023", source: "BPS" },
  { group: "Ekonomi", name: "PDB nominal 2016", value: "Rp12.401,7 triliun", year: "2016", source: "BPS" },
  { group: "Ekonomi", name: "PDB (US$)", value: "US$1.396,3 miliar", year: "2024", source: "World Bank" },
  { group: "Ekonomi", name: "Pertumbuhan ekonomi", value: "5,03%", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "Pertumbuhan ekonomi Q4", value: "5,02% (yoy)", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "Pertumbuhan ekonomi 2020", value: "−2,07%", year: "2020", source: "BPS" },
  { group: "Ekonomi", name: "PDB per kapita", value: "Rp78,62 juta (≈ US$4.960)", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "GNI per kapita (Atlas)", value: "US$4.810", year: "2023", source: "World Bank" },
  { group: "Ekonomi", name: "Konsumsi rumah tangga", value: "tumbuh 4,94%; ≈54% PDB", year: "2024", source: "BPS" },
  { group: "Ekonomi", name: "Rasio utang / PDB", value: "38,9%", year: "Sep 2024", source: "Kemenko / BPS" },
  { group: "Harga", name: "Inflasi (yoy, Desember)", value: "1,57%", year: "2024", source: "BPS" },
  { group: "Harga", name: "Inflasi 2022", value: "5,51%", year: "2022", source: "BPS" },
  { group: "Harga", name: "Inflasi 2023", value: "2,61%", year: "2023", source: "BPS" },
  { group: "Ketenagakerjaan", name: "Pengangguran terbuka (TPT, Agu)", value: "4,91%", year: "2024", source: "BPS" },
  { group: "Ketenagakerjaan", name: "Pengangguran terbuka (TPT, Feb)", value: "4,82%", year: "2024", source: "BPS" },
  { group: "Ketenagakerjaan", name: "Penduduk bekerja", value: "144,64 juta orang", year: "Agu 2024", source: "BPS" },
  { group: "Ketenagakerjaan", name: "Penganggur", value: "7,47 juta orang", year: "Agu 2024", source: "BPS" },
  { group: "Ketenagakerjaan", name: "TPAK", value: "70,63%", year: "Agu 2024", source: "BPS" },
  { group: "Kemiskinan", name: "Penduduk miskin (Sep)", value: "8,57% (24,06 juta jiwa)", year: "2024", source: "BPS" },
  { group: "Kemiskinan", name: "Penduduk miskin (Mar)", value: "9,03% (25,22 juta jiwa)", year: "2024", source: "BPS" },
  { group: "Kemiskinan", name: "Kemiskinan perkotaan", value: "7,09%", year: "Mar 2024", source: "BPS" },
  { group: "Kemiskinan", name: "Kemiskinan perdesaan", value: "11,79%", year: "Mar 2024", source: "BPS" },
  { group: "Kemiskinan", name: "Garis kemiskinan", value: "Rp582.932/kapita/bulan", year: "Mar 2024", source: "BPS" },
  { group: "Kemiskinan", name: "Rasio gini", value: "0,379", year: "Mar 2024", source: "BPS" },
  { group: "Pembangunan", name: "IPM", value: "75,02 (Tinggi)", year: "2024", source: "BPS" },
  { group: "Pembangunan", name: "Umur harapan hidup", value: "74,15 tahun", year: "2024", source: "BPS" },
  { group: "Pembangunan", name: "Harapan lama sekolah", value: "13,21 tahun", year: "2024", source: "BPS" },
  { group: "Pembangunan", name: "Rata-rata lama sekolah", value: "8,85 tahun", year: "2024", source: "BPS" },
  { group: "Pembangunan", name: "Pengeluaran riil per kapita", value: "Rp12,341 juta/tahun", year: "2024", source: "BPS" },
];

export const SOURCES = [
  { figure: "PDB nominal 2016–2024 (Rp12.401,7 T s.d. Rp22.139,0 T)", source: "BPS, via Indonesia Investments (tabel PDB harga berlaku); silang-cek FRED/IMF", note: "2020: Rp15.443,4 T; 2022: Rp19.588,5 T." },
  { figure: "PDB US$1.396,3 miliar 2024; GNI per kapita Atlas US$4.810 (2023)", source: "World Bank, World Development Indicators", note: "GNI Atlas 2023 juga dikutip dalam paparan Kepala BPS (ISEI, Jun 2025)." },
  { figure: "Bekerja 144,64 juta; penganggur 7,47 juta; TPAK 70,63% (Agu 2024); TPT Feb 2024 4,82%", source: "BPS, Sakernas Agustus 2024, via Kemenko Perekonomian", note: "7,47 / (144,64 + 7,47) = 4,91% — konsisten dengan TPT Agustus." },
  { figure: "Kemiskinan Maret 2024 9,03% (25,22 juta); kota 7,09%; desa 11,79%; garis kemiskinan Rp582.932; gini 0,379", source: "BPS, Profil Kemiskinan Maret 2024 (rilis 1 Jul 2024)", note: "Garis kemiskinan September 2024: Rp595.242/kapita/bulan." },
  { figure: "Jumlah penduduk 2024 (281,6 juta) dan 2022–2023", source: "BPS, Jumlah Penduduk Pertengahan Tahun (Tabel Statistik, diperbarui 28 Jun 2024)", note: "Proyeksi Penduduk Indonesia 2020–2050 hasil Sensus Penduduk 2020." },
  { figure: "Penduduk menurut provinsi 2024 (12 terbesar), kepadatan, laju pertumbuhan", source: "BPS, publikasi Peringkat Provinsi dalam Statistik 2025 (BPS Jawa Barat) — Gambar 3, 4, 5", note: "Sumber data: BPS, Hasil Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun/Juni)." },
  { figure: "PDB 2024 Rp22.138,96 triliun; pertumbuhan 5,03%; PDB per kapita Rp78,62 juta (US$4.960,33)", source: "BPS, rilis PDB Triwulan IV-2024 (5 Feb 2025), via Kemenko Perekonomian", note: "PDB ADHB 2024 Rp22.138,96 triliun; ADHK 2010 Rp12.920,28 triliun." },
  { figure: "Inflasi 2024 1,57% (yoy) dan deret 2021–2024", source: "BPS, rilis inflasi 2 Jan 2025", note: "Inflasi Desember year-on-year." },
  { figure: "Pengangguran terbuka (TPT) Agustus 2024 4,91% dan deret 2019–2024", source: "BPS, Sakernas Agustus", note: "Deret Agustus tiap tahun." },
  { figure: "Kemiskinan September 2024 8,57% (24,06 juta jiwa) dan deret 2019–2024", source: "BPS, rilis kemiskinan September 2024", note: "Deret September tiap tahun." },
  { figure: "IPM 2024 75,02; UHH 74,15; HLS 13,21; RLS 8,85; pengeluaran Rp12,341 juta", source: "BPS, Indeks Pembangunan Manusia 2024 (rilis 15 Nov 2024)", note: "IPM 2023: 74,39; kategori IPM 2024: Tinggi." },
  { figure: "Sebaran penduduk menurut pulau (Jawa 55,93%; Sumatera 21,81%; dst.)", source: "Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih Semester I 2024", note: "Total 282.477.584 jiwa; Maluku 1,17% dan Papua 2,00% menurut rilis yang sama." },
  { figure: "Luas wilayah 1.890.180 km²; 17.380 pulau; 38 provinsi; 514 kabupaten/kota", source: "Kemendagri Kepmendagri 300.2.2-2430/2025 dan Badan Informasi Geospasial (Gazeter 2024)", note: "514 = 416 kabupaten + 98 kota." },
  { figure: "Rasio utang 38,9% terhadap PDB (Sep 2024); konsumsi rumah tangga 54% PDB", source: "Kemenko Perekonomian / BPS, 2024–2025", note: "Angka pembanding, bukan deret utama." },
];

export const RELEASES = [
  { date: "5 Feb 2025", title: "PDB Triwulan IV-2024: ekonomi tumbuh 5,03% sepanjang 2024", tag: "Ekonomi" },
  { date: "2 Jan 2025", title: "Inflasi 2024 tercatat 1,57% (yoy) — terendah sejak 1998", tag: "Harga" },
  { date: "15 Nov 2024", title: "IPM 2024 mencapai 75,02 — kategori Tinggi", tag: "Pembangunan" },
  { date: "Sep 2024", title: "Penduduk miskin 24,06 juta jiwa (8,57%)", tag: "Kemiskinan" },
  { date: "Agu 2024", title: "Tingkat pengangguran terbuka 4,91%", tag: "Ketenagakerjaan" },
  { date: "Jun 2024", title: "Jumlah penduduk pertengahan tahun 281,6 juta jiwa", tag: "Kependudukan" },
];

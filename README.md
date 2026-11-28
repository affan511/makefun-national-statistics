# NusaStat — Indonesia dalam angka

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/affan511/makefun-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/affan511/makefun-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for **Indonesia**, built for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
($50, 10 places × $5; deadline 29 Nov 2026 05:39 UTC).

## What it is

A static site that runs offline in a browser from its own files, on desktop
and on a phone. No build step, no network request, no copied branding.

- **Beranda** — hero, peta interaktif Indonesia (klik gugus pulau untuk
  panel rinciannya), 6 key indicators, GDP-growth line chart, inflation
  bar chart, top-5 provinces chart (toggle: juta jiwa / % nasional),
  island population shares, latest official releases.
- **Ekonomi** — GDP, pertumbuhan 2019–2024, PDB nominal 2016–2024,
  inflasi 2019–2024, debt ratio, household consumption, dan pembacaan 2024.
- **Penduduk** — population 2020–2024, HDI 2020–2024 and its 4 components,
  poverty 2019–2024, open unemployment 2019–2024, employment Aug 2024.
- **Provinsi** — the 12 largest provinces by 2024 population, with search,
  island filter chips, and sorting by population, density, or name; each
  province has its own detail page.
- **Indikator** — 49 sourced indicators in one searchable, filterable index.
- **Tentang & Sumber** — methodology and a source table for every figure.

## Data — real, cited, nothing invented

Reference year **2024** (the latest complete year published by BPS).
Sources: BPS (population, GDP, inflation, unemployment, poverty, HDI),
Ditjen Dukcapil Kemendagri (island shares), Kemendagri / BIG (area,
islands, administrative divisions). Every figure is cited on the
Metodologi &amp; Sumber page. Only the 12 largest provinces are shown —
the other 26 are left out rather than filled with unverified numbers.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## Files

- `app/index.html`, `app/style.css` — page shell and original design
- `app/data.js` — all figures + sources (49-indicator index included)
- `app/charts.js` — dependency-free SVG chart builders
- `app/map.js` — schematic clickable SVG map of the island groups
- `app/views.js` — the six pages
- `app/main.js` — hash router + map/search interactions
- `main.ts` — hands the entry in (copies `app/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — kit copy, unchanged
- `screenshots/` — 4 real renders (desktop + phone)
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.

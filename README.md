# NusaData — Indonesia, in numbers

A national statistics site for Indonesia, built for the make.fun bounty
**best-national-statistics-site-20261126-0539**.

Every figure on the site is real and checked against the source named
next to it: **BPS — Statistics Indonesia** for almost everything, the
**World Bank** for international comparisons, and **Bank Indonesia** for
the inflation target. Nothing is invented — a figure that could not be
verified was left out. The full bibliography (21 sources, with
publisher, exact release and year) is on the site's Sources page.

## What's on the site

- **Overview** — eight headline figures: population 284.44 million
  (2025), GDP Rp23,821.1 trillion with 5.11% growth, GDP per capita
  US$5,083, December inflation 2.92%, unemployment 4.75%, poverty
  8.07% and HDI 75.90.
- **Population** — censuses 1961–2020, fertility 2.13, urban share 59.2%.
- **Economy** — GDP growth and size 2019–2025, expenditure shares,
  Q1 2026 growth of 5.61%.
- **Prices** — December year-on-year inflation next to the World Bank
  annual average, with Bank Indonesia's 2.5% ± 1% target band.
- **Employment** — unemployment, informal work 59.40%, wages, work status.
- **Welfare** — poverty 8.07%, HDI 75.90, the provincial HDI gap,
  Gini 34.4.
- **Compare** — pick any two of six indicators and see them side by side.
- **Sources** — every source, with release and date.

## Things a visitor can actually do

- Follow the header navigation to all eight pages; the headline stat
  cards link to their topic page too.
- Use the Compare tool: two dropdowns redraw both charts and the
  source note underneath.
- Download the figures behind any data table with its **Download CSV**
  button.
- Read the charts on a phone: the layout collapses to one column and
  the charts scale to the screen.

## How it is built

Static files only — `app/` has no build step and can be served by any
static file server. The charts are hand-built inline SVG (no chart
library, no network requests, no fonts fetched from anywhere). The
site is plain HTML, CSS and JavaScript modules:

- `app/data.js` — every figure, with its source.
- `app/charts.js` — bar, line, horizontal-bar and donut charts as SVG.
- `app/views.js` — one view function per page.
- `app/main.js` — hash routing, CSV downloads, the compare tool.
- `app/style.css` — the whole visual design.
- `app/index.html` — the shell: header, `#app`, footer.

## Run it locally

```sh
node serve.ts
# open http://127.0.0.1:8123/
```

Requires Node 22+ (the `--experimental-strip-types` flag the README of
the kit mentions is not needed — plain `node serve.ts` works on
Node 22.18 and later).

## Hand-in

`main.ts` copies `app/` and `screenshots/` into the output directory
and writes `dossier.json` through `vendor/makefun-frontend.ts`
(copied unchanged from the bounty kit).

## License

MIT — see `LICENSE`.

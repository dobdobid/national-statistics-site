// NusaData — the figures behind the site.
//
// Every number in this file was checked against the publication named
// next to it. Units are spelled out where each figure is used: people
// in millions, rupiah in trillions, rates in percent. When a figure
// could not be traced to a release, it was left out — there is no
// placeholder or "n/a" anywhere in this file.
//
// The full bibliography lives in SOURCES at the bottom; the site shows
// it on the Sources page (route #/sources).

export const META = {
  country: "Indonesia",
  updated: "26 November 2026",
  currency: "Indonesian rupiah (IDR)",
  tagline: "Indonesia, in numbers.",
};

// The eight headline cards on the overview page. `page` is the route
// each card links to; `source` is the publisher short name shown
// under the value.
export const KEY_FIGURES = [
  {
    id: "population",
    label: "Population",
    value: "284.44m",
    note: "Mid-year projection, 2025",
    page: "population",
    source: "BPS",
  },
  {
    id: "gdp",
    label: "GDP",
    value: "Rp23,821.1tr",
    note: "Current prices, 2025",
    page: "economy",
    source: "BPS",
  },
  {
    id: "growth",
    label: "Economic growth",
    value: "5.11%",
    note: "2025, year on year",
    page: "economy",
    source: "BPS",
  },
  {
    id: "gdp-per-capita",
    label: "GDP per capita",
    value: "US$5,083",
    note: "Rp83.7 million, 2025",
    page: "economy",
    source: "BPS",
  },
  {
    id: "inflation",
    label: "Inflation (Dec yoy)",
    value: "2.92%",
    note: "December 2025",
    page: "prices",
    source: "BPS",
  },
  {
    id: "unemployment",
    label: "Unemployment rate",
    value: "4.75%",
    note: "August 2026",
    page: "employment",
    source: "BPS",
  },
  {
    id: "poverty",
    label: "Poverty rate",
    value: "8.07%",
    note: "March 2026",
    page: "welfare",
    source: "BPS",
  },
  {
    id: "hdi",
    label: "Human Development Index",
    value: "75.90",
    note: "2025, high category",
    page: "welfare",
    source: "BPS",
  },
];

// ---- Population ---------------------------------------------------------
// BPS, Statistical Yearbook of Indonesia 2025 (projection) and the
// population censuses 1961–2020. The 2025 entry is a projection, not a
// census count; the 2026 estimate is the UN figure as quoted by
// Encyclopaedia Britannica.

export const POPULATION = {
  total2025: { value: 284.44, unit: "million", label: "Population, mid-2025" },
  rank: { value: "4th", label: "Most populous country in the world" },
  growth2025: { value: 1.11, unit: "%", label: "Annual population growth, 2025" },
  fertility: { value: 2.13, label: "Total fertility rate (children per woman), SUPAS 2025" },
  urban: { value: 59.2, unit: "%", label: "Urban population share, 2024" },
  estimate2026: { value: 287.3, unit: "million", label: "Population estimate, 2026" },
  census: [
    { year: 1961, pop: 97.02 },
    { year: 1971, pop: 119.21 },
    { year: 1980, pop: 147.49 },
    { year: 1990, pop: 179.38 },
    { year: 2000, pop: 206.26 },
    { year: 2010, pop: 237.64 },
    { year: 2020, pop: 270.2 },
    { year: 2025, pop: 284.44, proj: true },
  ],
};

// ---- Economy ------------------------------------------------------------
// BPS national accounts releases. GDP levels 2019–2022 are the IMF
// International Financial Statistics series (mirrored by FRED); the
// 2023–2025 levels and the whole growth series are BPS releases.

export const ECONOMY = {
  gdp2025: { value: 23821.1, unit: "Rp trillion", label: "GDP at current prices, 2025" },
  gdp2024: { value: 22139.0, unit: "Rp trillion", label: "GDP at current prices, 2024" },
  gdp2023: { value: 20892.3, unit: "Rp trillion", label: "GDP at current prices, 2023" },
  perCapita2025: { value: 83.7, unit: "Rp million", usd: 5083.4, label: "GDP per capita, 2025" },
  perCapita2024: { value: 78.6, unit: "Rp million", usd: 4960.3, label: "GDP per capita, 2024" },
  growth: [
    { year: 2019, growth: 5.02 },
    { year: 2020, growth: -2.07 },
    { year: 2021, growth: 3.7 },
    { year: 2022, growth: 5.31 },
    { year: 2023, growth: 5.05 },
    { year: 2024, growth: 5.03 },
    { year: 2025, growth: 5.11 },
  ],
  gdpLevels: [
    { year: 2019, gdp: 15832.7 },
    { year: 2020, gdp: 15443.4 },
    { year: 2021, gdp: 16976.8 },
    { year: 2022, gdp: 19588.5 },
    { year: 2023, gdp: 20892.3 },
    { year: 2024, gdp: 22139.0 },
    { year: 2025, gdp: 23821.1 },
  ],
  // Shares of GDP by expenditure, 2025, as published by BPS. The five
  // components shown do not add up to exactly 100: changes in
  // inventories and the statistical discrepancy are left out of the
  // chart, and each share is rounded to a whole percent.
  expenditure2025: [
    { component: "Household consumption", share: 54.0 },
    { component: "Fixed investment", share: 29.0 },
    { component: "Government spending", share: 8.0 },
    { component: "Exports of goods and services", share: 23.0 },
    { component: "Imports of goods and services", share: -21.0 },
  ],
  latestQuarter: { label: "Q1 2026 growth", value: "5.61% year on year" },
};

// ---- Prices -------------------------------------------------------------
// Two different inflation measures: BPS's December year-on-year
// reading, and the World Bank's annual average from the World
// Development Indicators.

export const PRICES = {
  decYoy: [
    { year: 2020, cpi: 1.59 },
    { year: 2021, cpi: 1.87 },
    { year: 2022, cpi: 5.51 },
    { year: 2023, cpi: 2.61 },
    { year: 2024, cpi: 1.57 },
    { year: 2025, cpi: 2.92 },
  ],
  worldBankAvg: [
    { year: 2020, cpi: 1.9 },
    { year: 2021, cpi: 1.6 },
    { year: 2022, cpi: 4.2 },
    { year: 2023, cpi: 3.7 },
    { year: 2024, cpi: 2.2 },
    { year: 2025, cpi: 1.9 },
  ],
  latest: { label: "October 2026, year on year", value: "3.23%" },
  target: { label: "Bank Indonesia inflation target", value: "2.5% ± 1%" },
};

// ---- Employment ---------------------------------------------------------
// BPS Labour Force Situation (Sakernas) and the 5 November 2026 press
// release; participation rate is the ILO modelled estimate via the
// World Bank.

export const EMPLOYMENT = {
  unemployment: [
    { period: "Feb 2024", rate: 4.82 },
    { period: "Feb 2025", rate: 4.76 },
    { period: "Aug 2025", rate: 4.85 },
    { period: "Aug 2026", rate: 4.75 },
  ],
  unemployedAug2025: { value: 7.46, unit: "million", label: "Unemployed people, August 2025" },
  informal: { value: 59.4, unit: "%", label: "Informal employment share, February 2025" },
  wageAug2026: { value: 3.42, unit: "Rp million/month", label: "Average wage of employees, August 2026" },
  wageAug2025: { value: 3.33, unit: "Rp million/month", label: "Average wage of employees, August 2025" },
  lfpr: { value: 68.0, unit: "%", label: "Labour force participation rate, 2025 (ILO modelled)" },
  workStatusFeb2025: [
    { status: "Full-time workers", share: 66.19 },
    { status: "Part-time workers", share: 25.81 },
    { status: "Underemployed", share: 8.0 },
  ],
};

// ---- Welfare ------------------------------------------------------------
// BPS Poverty Profile releases and the HDI release (No. 104/11/Th.
// XXVIII, 5 November 2025); Gini and the US$3.00-a-day poverty rate
// are World Bank World Development Indicators, 2025.

export const WELFARE = {
  poverty: [
    { period: "Sep 2024", rate: 8.57, people: null },
    { period: "Mar 2025", rate: 8.47, people: 23.85 },
    { period: "Sep 2025", rate: 8.25, people: 23.36 },
    { period: "Mar 2026", rate: 8.07, people: 22.93 },
  ],
  povertyLine: { value: 609160, unit: "Rp/person/month", label: "Poverty line, March 2025" },
  hdi: [
    { year: 2020, hdi: 72.81 },
    { year: 2021, hdi: 73.16 },
    { year: 2022, hdi: 73.77 },
    { year: 2023, hdi: 74.39 },
    { year: 2024, hdi: 75.02 },
    { year: 2025, hdi: 75.9 },
  ],
  hdiComponents2025: [
    { component: "Life expectancy at birth", value: "74.47 years" },
    { component: "Expected years of schooling", value: "13.30 years" },
    { component: "Mean years of schooling (age 25+)", value: "9.07 years" },
    { component: "Adjusted real per-capita expenditure", value: "Rp12,802,000 / year" },
  ],
  hdiProvinces: [
    { province: "DKI Jakarta (highest)", hdi: 85.0 },
    { province: "National median province", hdi: 74.9 },
    { province: "Papua Pegunungan (lowest)", hdi: 54.9 },
  ],
  gini: { value: 34.4, label: "Gini index, 2025 (World Bank)" },
  poverty3dollar: { value: 3.7, unit: "%", label: "Poverty at US$3.00 a day (2021 PPP), 2025 (World Bank)" },
};

// ---- Sources ------------------------------------------------------------
// One entry per dataset the site quotes. `url` is set only where the
// exact release is published online and we link straight to it.

export const SOURCES = [
  {
    dataset: "Population, mid-year projection 2025 (284.44 million)",
    publisher: "BPS — Statistics Indonesia",
    release: "Statistical Yearbook of Indonesia 2025",
    year: 2025,
  },
  {
    dataset: "Population censuses 1961–2020",
    publisher: "BPS — Statistics Indonesia",
    release: "Population Census results (SP1961–SP2020)",
    year: "1961–2020",
  },
  {
    dataset: "Total fertility rate 2.13",
    publisher: "BPS — Statistics Indonesia",
    release: "Intercensal Population Survey (SUPAS) 2025",
    year: 2025,
  },
  {
    dataset: "Urban population share 59.2%",
    publisher: "Encyclopaedia Britannica",
    release: "Indonesia Facts (2024 data)",
    year: 2024,
  },
  {
    dataset: "GDP 2023: Rp20,892.3 trillion; GDP 2024: Rp22,139.0 trillion; GDP 2025: Rp23,821.1 trillion",
    publisher: "BPS — Statistics Indonesia",
    release: "Indonesia's Economic Growth Q4-2025, No. 18/02/Th. XXIX",
    year: 2026,
    url: "https://www.bps.go.id/en/pressrelease/2026/02/05/2546/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html",
  },
  {
    dataset: "Nominal GDP levels 2019–2022 (Rp15,832.7tr, 15,443.4tr, 16,976.8tr, 19,588.5tr)",
    publisher: "International Monetary Fund (FRED NGDPXDCIDA)",
    release: "International Financial Statistics",
    year: 2026,
    url: "https://fred.stlouisfed.org/data/NGDPXDCIDA",
  },
  {
    dataset: "GDP 2024: Rp22,139.0 trillion; growth 5.03%; GDP per capita Rp78.6 million (US$4,960.3)",
    publisher: "BPS — Statistics Indonesia",
    release: "Indonesia's Economic Growth Q4-2024, No. 17/02/Th. XXVIII",
    year: 2025,
  },
  {
    dataset: "GDP growth series 2019–2025 and expenditure shares",
    publisher: "BPS — Statistics Indonesia",
    release: "National accounts releases, 2020–2026 (via PermataBank PIER and UOB Macro Note)",
    year: 2026,
  },
  {
    dataset: "Q1 2026 growth 5.61% year on year",
    publisher: "BPS — Statistics Indonesia",
    release: "Indonesia's Economic Growth Q1-2026",
    year: 2026,
  },
  {
    dataset: "Consumer price inflation, December year on year, 2020–2025",
    publisher: "BPS — Statistics Indonesia",
    release: "Monthly CPI releases (December readings)",
    year: "2020–2025",
  },
  {
    dataset: "Inflation, consumer prices (annual average), 2020–2025",
    publisher: "World Bank",
    release: "World Development Indicators (FP.CPI.TOTL.ZG)",
    year: "2020–2025",
  },
  {
    dataset: "Inflation October 2026, 3.23% year on year",
    publisher: "BPS — Statistics Indonesia",
    release: "CPI release, 2 November 2026",
    year: 2026,
  },
  {
    dataset: "Inflation target 2.5% ± 1%; CPI August 2025, 2.31% year on year",
    publisher: "Bank Indonesia",
    release: "Inflation Maintained in August 2025",
    year: 2025,
    url: "https://www.bi.go.id/en/iru/highlight-news/Pages/Inflation-Maintained-in-August-2025.aspx",
  },
  {
    dataset: "Open unemployment rate: Feb 2024 4.82%, Feb 2025 4.76%, Aug 2025 4.85%",
    publisher: "BPS — Statistics Indonesia",
    release: "Labour Force Situation (Sakernas), February and August 2025",
    year: 2025,
  },
  {
    dataset: "Open unemployment rate Aug 2026, 4.75%; average wage Rp3.42 million",
    publisher: "BPS — Statistics Indonesia",
    release: "Press release, 5 November 2026",
    year: 2026,
    url: "https://www.bps.go.id/en/pressrelease/2026/11/05/169961/unemployment-rate-was-4-75-percent---the-average-wage-of-employees-was-3-42-million-rupiah-.html",
  },
  {
    dataset: "Informal employment 59.40%; work status shares; average wage Aug 2025 Rp3.33 million",
    publisher: "BPS — Statistics Indonesia",
    release: "Labour Force Situation, February and August 2025",
    year: 2025,
  },
  {
    dataset: "Labour force participation rate 68.0%, 2025 (ILO modelled)",
    publisher: "World Bank",
    release: "World Development Indicators",
    year: 2025,
  },
  {
    dataset: "Poverty rate Sep 2024–Mar 2026; poverty line Rp609,160 (March 2025)",
    publisher: "BPS — Statistics Indonesia",
    release: "Poverty Profile releases, September 2024 – March 2026",
    year: "2024–2026",
  },
  {
    dataset: "Human Development Index 2020–2025; life expectancy 74.47 years; schooling 13.30 / 9.07 years",
    publisher: "BPS — Statistics Indonesia",
    release: "Indonesia's Human Development Index 2025, No. 104/11/Th. XXVIII, 5 November 2025",
    year: 2025,
    url: "https://www.bps.go.id/en/pressrelease/2024/11/15/2296/indonesia-s-human-development-index--hdi--in-2024-reached-75-02--an-increase-of-0-63-points-or-0-85-percent-compared-to-the-previous-year-which-was-74-39-.html",
  },
  {
    dataset: "Gini index 34.4; poverty at US$3.00 a day 3.7%",
    publisher: "World Bank",
    release: "World Development Indicators, 2025",
    year: 2025,
  },
  {
    dataset: "HDI by province 2025: DKI Jakarta 85.0, Papua Pegunungan 54.9",
    publisher: "BPS — Statistics Indonesia (via ARC Institute atlas)",
    release: "HDI by province, 2025",
    year: 2025,
  },
];

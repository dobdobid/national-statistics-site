// NusaData page views.
//
// Each view builds a DOM fragment for one route and returns it;
// main.js drops the fragment into #app. Charts are SVG elements
// built by charts.js and mounted into the .chart-slot placeholders
// inside the fragment, so a view never writes chart markup by hand.
//
// All text on the pages is written for a reader who is not an
// economist: every term is explained where it first appears, and
// every figure carries its source and year.
import {
  META,
  KEY_FIGURES,
  POPULATION,
  ECONOMY,
  PRICES,
  EMPLOYMENT,
  WELFARE,
  SOURCES,
} from "./data.js";
import { barChart, lineChart, hbarChart, donutChart } from "./charts.js";

// Escape text that goes into an HTML string.
function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// A headline stat card that links to its topic page.
function headlineCard(figure) {
  return `<a class="stat-card" href="#/${figure.page}">
    <span class="stat-label">${esc(figure.label)}</span>
    <span class="stat-value">${esc(figure.value)}</span>
    <span class="stat-note">${esc(figure.note)} · ${esc(figure.source)}</span>
  </a>`;
}

// A card holding one chart: heading, subtitle, and the SVG element.
function chartCard(title, subtitle, chartSvg) {
  const card = document.createElement("div");
  card.className = "chart-card";
  card.innerHTML = `<h3>${esc(title)}</h3><p class="muted">${esc(subtitle)}</p>`;
  const slot = document.createElement("div");
  slot.className = "chart-slot";
  slot.appendChild(chartSvg);
  card.appendChild(slot);
  return card;
}

// A card holding a data table plus a working Download CSV button.
// `rows` are HTML cells (already escaped where needed); `csvRows` are
// the plain values the download writes.
function tableCard(title, headers, rows, csvName, csvRows, note) {
  const head = headers.map((h) => `<th>${esc(h)}</th>`).join("");
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");
  return `<section class="card">
    <div class="card-head"><h3>${esc(title)}</h3>
      <button class="btn" data-csv="${esc(csvName)}" data-csv-rows='${esc(JSON.stringify(csvRows))}'>Download CSV</button>
    </div>
    <table class="data-table">
      <thead><tr>${head}</tr></thead>
      <tbody>${body}</tbody>
    </table>${note ? `<p class="muted">${esc(note)}</p>` : ""}</section>`;
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------
export function viewOverview() {
  const populationChart = barChart(
    POPULATION.census.map((c) => ({ label: String(c.year), value: c.pop, proj: c.proj })),
    {
      title: "Population of Indonesia by census",
      format: (v) => v.toFixed(0) + "m",
      highlightLast: true,
    },
  );
  const growthChart = lineChart(
    ECONOMY.growth.map((g) => ({ label: String(g.year), value: g.growth })),
    { title: "Real GDP growth, percent per year", yMin: -3, yMax: 6 },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Official statistics · ${esc(META.country)}</p>
    <h1>Indonesia, in numbers.</h1>
    <p class="lede">Population, the economy, prices, jobs and welfare — the latest
    figures from BPS — Statistics Indonesia and the World Bank, explained
    in plain language and shown in charts you can read on any phone.</p>
    <p class="hero-meta">Updated ${esc(META.updated)} · All figures verified against the source named under each one.</p>
  </section>
  <section class="stat-grid">${KEY_FIGURES.map(headlineCard).join("")}</section>
  <section class="chart-grid"></section>
  <section class="explore">
    <h2>Explore the data</h2>
    <div class="explore-grid">
      <a class="explore-card" href="#/population"><strong>Population</strong><span>284.44 million people, census history since 1961, fertility and urban share.</span></a>
      <a class="explore-card" href="#/economy"><strong>Economy</strong><span>GDP Rp23,821.1 trillion in 2025, 5.11% growth, and what drives it.</span></a>
      <a class="explore-card" href="#/prices"><strong>Prices</strong><span>Inflation 2.92% in December 2025 — inside Bank Indonesia's target band.</span></a>
      <a class="explore-card" href="#/employment"><strong>Employment</strong><span>Unemployment 4.75%, average wage Rp3.42 million a month.</span></a>
      <a class="explore-card" href="#/welfare"><strong>Welfare</strong><span>Poverty down to 8.07%; Human Development Index 75.90.</span></a>
      <a class="explore-card" href="#/charts"><strong>Compare charts</strong><span>Pick any two indicators and compare them side by side.</span></a>
    </div>
  </section>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">
      <li><strong>5 Nov 2026</strong> — BPS: unemployment 4.75% and average wage Rp3.42 million (August 2026).</li>
      <li><strong>5 Nov 2025</strong> — BPS: Human Development Index 2025 reaches 75.90.</li>
      <li><strong>2 Nov 2026</strong> — BPS: inflation 3.23% year on year in October 2026.</li>
      <li><strong>5 Feb 2026</strong> — BPS: the economy grew 5.11% in 2025; GDP Rp23,821.1 trillion.</li>
      <li><strong>2025</strong> — World Bank: Gini index 34.4; poverty at US$3.00 a day 3.7%.</li>
    </ul>
    <p><a href="#/sources">See every source, with releases and dates →</a></p>
  </section>`;
  const grid = frag.querySelector(".chart-grid");
  grid.appendChild(chartCard(
    "Population: 97 million to 284 million",
    "Census results 1961–2020 and the 2025 mid-year projection (*).",
    populationChart,
  ));
  grid.appendChild(chartCard(
    "Economic growth, 2019–2025",
    "Real GDP growth, percent per year. The 2020 dip is the COVID-19 recession.",
    growthChart,
  ));
  return frag;
}

// ---------------------------------------------------------------------------
// Population
// ---------------------------------------------------------------------------
export function viewPopulation() {
  const chart = barChart(
    POPULATION.census.map((c) => ({ label: String(c.year), value: c.pop, proj: c.proj })),
    {
      title: "Population of Indonesia by census",
      format: (v) => v.toFixed(0) + "m",
      highlightLast: true,
    },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. Its population
    almost tripled between the first census in 1961 and the 2025 projection.</p></section>
  <section class="stat-grid">
    <div class="stat-card"><span class="stat-label">Population, mid-2025</span><span class="stat-value">284.44m</span><span class="stat-note">BPS projection</span></div>
    <div class="stat-card"><span class="stat-label">World ranking</span><span class="stat-value">4th</span><span class="stat-note">After India, China and the United States</span></div>
    <div class="stat-card"><span class="stat-label">Annual growth, 2025</span><span class="stat-value">1.11%</span><span class="stat-note">BPS</span></div>
    <div class="stat-card"><span class="stat-label">2026 estimate</span><span class="stat-value">287.3m</span><span class="stat-note">Encyclopaedia Britannica</span></div>
  </section>
  <div class="chart-grid single"></div>
  <section class="two-col">
    <div class="card"><h3>Fertility and cities</h3>
      <dl class="facts">
        <div><dt>Total fertility rate</dt><dd><strong>2.13</strong> children per woman (SUPAS 2025, BPS) — close to replacement level of 2.1.</dd></div>
        <div><dt>Urban share</dt><dd><strong>59.2%</strong> of people live in urban areas (2024, Encyclopaedia Britannica).</dd></div>
      </dl>
    </div>
    <div class="card"><h3>How to read this</h3>
      <p>Censuses count everyone in the country on one day; the 2025 figure is a
      mid-year projection based on the 2020 census and the 2025 intercensal
      survey, not a new count. The 2026 estimate comes from the United Nations
      population estimates as reported by Britannica.</p>
    </div>
  </section>`;
  frag.querySelector(".chart-grid").appendChild(chartCard(
    "Population by census, 1961–2025",
    "Millions of people. * 2025 is a projection.",
    chart,
  ));
  frag.insertAdjacentHTML("beforeend", tableCard(
    "Population by census",
    ["Year", "Population (million)", "Type"],
    POPULATION.census.map((c) => [
      `<strong>${c.year}</strong>`,
      c.pop.toFixed(2),
      c.proj ? "Projection" : "Census",
    ]),
    "population-census.csv",
    [["Year", "Population (million)"], ...POPULATION.census.map((c) => [c.year, c.pop])],
    "Source: BPS — Statistics Indonesia, population censuses 1961–2020 and Statistical Yearbook 2025.",
  ));
  frag.insertAdjacentHTML("beforeend", `<p class="page-nav">Next: <a href="#/economy">Economy →</a></p>`);
  return frag;
}

// ---------------------------------------------------------------------------
// Economy
// ---------------------------------------------------------------------------
export function viewEconomy() {
  const growthChart = lineChart(
    ECONOMY.growth.map((g) => ({ label: String(g.year), value: g.growth })),
    { title: "Real GDP growth, percent per year", yMin: -3, yMax: 6 },
  );
  const levelChart = barChart(
    ECONOMY.gdpLevels.map((g) => ({ label: String(g.year), value: g.gdp })),
    {
      title: "GDP at current prices",
      format: (v) => "Rp" + v.toLocaleString("en-US", { maximumFractionDigits: 0 }) + "tr",
      axisFormat: (v) => v.toLocaleString("en-US", { maximumFractionDigits: 0 }),
      highlightLast: true,
    },
  );
  const expenditureChart = hbarChart(
    ECONOMY.expenditure2025.map((e) => ({ label: e.component, value: e.share })),
    { title: "GDP by expenditure, 2025" },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Money</p>
    <h1>Economy</h1>
    <p class="lede">Indonesia's economy is the world's 17th largest by nominal GDP.
    It grew 5.11% in 2025 — faster than in 2023 and 2024 — and household
    spending drives more than half of it.</p></section>
  <section class="stat-grid">
    <div class="stat-card"><span class="stat-label">GDP, 2025</span><span class="stat-value">Rp23,821.1tr</span><span class="stat-note">Current prices, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Growth, 2025</span><span class="stat-value">5.11%</span><span class="stat-note">Year on year, BPS</span></div>
    <div class="stat-card"><span class="stat-label">GDP per capita, 2025</span><span class="stat-value">US$5,083</span><span class="stat-note">Rp83.7 million, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Latest quarter</span><span class="stat-value">5.61%</span><span class="stat-note">Q1 2026 growth, year on year, BPS</span></div>
  </section>
  <div class="chart-grid"></div>
  <div class="chart-grid single"></div>
  <section class="two-col">
    <div class="card"><h3>What the numbers mean</h3>
      <p><strong>GDP</strong> is the total value of everything produced in the country in a
      year. <strong>Growth</strong> compares that value with the previous year after removing
      price changes, so 5.11% means the economy produced about 5% more in real
      terms than in 2024.</p>
      <p><strong>GDP per capita</strong> divides GDP by the population — a rough average of
      output per person, not income per person.</p></div>
    <div class="card"><h3>Why 2020 looks different</h3>
      <p>Growth fell to −2.07% in 2020, the first contraction since the 1997–98
      Asian financial crisis, as COVID-19 shut down activity. Growth bounced
      back to 3.70% in 2021 and 5.31% in 2022, and has stayed near 5% since.</p></div>
  </section>`;
  const grids = frag.querySelectorAll(".chart-grid");
  grids[0].appendChild(chartCard(
    "Economic growth, 2019–2025",
    "Real GDP growth, percent per year.",
    growthChart,
  ));
  grids[0].appendChild(chartCard(
    "GDP size, 2019–2025",
    "GDP at current prices, trillion rupiah.",
    levelChart,
  ));
  grids[1].appendChild(chartCard(
    "What makes up GDP, 2025",
    "Share of GDP by expenditure. Imports are subtracted, so they are negative.",
    expenditureChart,
  ));
  frag.insertAdjacentHTML("beforeend", tableCard(
    "GDP and growth, 2019–2025",
    ["Year", "GDP (Rp trillion)", "Growth (%)"],
    ECONOMY.growth.map((g, i) => [
      `<strong>${g.year}</strong>`,
      ECONOMY.gdpLevels[i].gdp.toLocaleString("en-US", { minimumFractionDigits: 1 }),
      g.growth.toFixed(2),
    ]),
    "gdp-2019-2025.csv",
    [["Year", "GDP (Rp trillion)", "Growth (%)"], ...ECONOMY.growth.map((g, i) => [g.year, ECONOMY.gdpLevels[i].gdp, g.growth])],
    "Sources: BPS national accounts releases 2020–2026 (growth and 2023–2025 levels); IMF International Financial Statistics via FRED (2019–2022 levels).",
  ));
  frag.insertAdjacentHTML("beforeend", `<p class="page-nav">Next: <a href="#/prices">Prices →</a></p>`);
  return frag;
}

// ---------------------------------------------------------------------------
// Prices
// ---------------------------------------------------------------------------
export function viewPrices() {
  const decemberChart = lineChart(
    PRICES.decYoy.map((p) => ({ label: String(p.year), value: p.cpi })),
    {
      title: "Inflation, December year on year",
      yMin: 0,
      yMax: 6,
      band: { low: 1.5, high: 3.5, label: "BI target 2.5% ± 1%" },
    },
  );
  const averageChart = lineChart(
    PRICES.worldBankAvg.map((p) => ({ label: String(p.year), value: p.cpi })),
    { title: "Inflation, annual average (World Bank)", yMin: 0, yMax: 6, color: "#b45309" },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Prices</p>
    <h1>Prices &amp; inflation</h1>
    <p class="lede">Inflation is how fast prices rise. In December 2025 prices were 2.92%
    higher than a year earlier — inside Bank Indonesia's target range of
    1.5% to 3.5%.</p></section>
  <section class="stat-grid">
    <div class="stat-card"><span class="stat-label">Inflation, Dec 2025</span><span class="stat-value">2.92%</span><span class="stat-note">Year on year, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Inflation, Oct 2026</span><span class="stat-value">3.23%</span><span class="stat-note">Year on year, BPS</span></div>
    <div class="stat-card"><span class="stat-label">BI target</span><span class="stat-value">2.5% ± 1%</span><span class="stat-note">Bank Indonesia</span></div>
    <div class="stat-card"><span class="stat-label">Annual average, 2025</span><span class="stat-value">1.9%</span><span class="stat-note">World Bank WDI</span></div>
  </section>
  <div class="chart-grid"></div>
  <section class="two-col">
    <div class="card"><h3>Two ways to measure it</h3>
      <p>BPS reports inflation <strong>year on year in December</strong> — how much more
      things cost in December than the previous December. The World Bank
      reports the <strong>annual average</strong> — the average price level over the whole
      year. The two numbers differ, and both are correct.</p></div>
    <div class="card"><h3>Why 2022 spiked</h3>
      <p>Inflation hit 5.51% in December 2022 after the government raised
      subsidised fuel prices in September 2022, pushing transport and food
      costs up. It fell back to 2.61% in 2023 and 1.57% in 2024.</p></div>
  </section>`;
  const grid = frag.querySelector(".chart-grid");
  grid.appendChild(chartCard(
    "Inflation in December, year on year",
    "BPS. The shaded band is Bank Indonesia's target range.",
    decemberChart,
  ));
  grid.appendChild(chartCard(
    "Inflation, annual average",
    "World Bank World Development Indicators.",
    averageChart,
  ));
  frag.insertAdjacentHTML("beforeend", tableCard(
    "Inflation, 2020–2025",
    ["Year", "December yoy, BPS (%)", "Annual average, World Bank (%)"],
    PRICES.decYoy.map((p, i) => [
      `<strong>${p.year}</strong>`,
      p.cpi.toFixed(2),
      PRICES.worldBankAvg[i].cpi.toFixed(1),
    ]),
    "inflation-2020-2025.csv",
    [["Year", "December yoy, BPS (%)", "Annual average, World Bank (%)"], ...PRICES.decYoy.map((p, i) => [p.year, p.cpi, PRICES.worldBankAvg[i].cpi])],
    "Sources: BPS monthly CPI releases; World Bank World Development Indicators (FP.CPI.TOTL.ZG).",
  ));
  frag.insertAdjacentHTML("beforeend", `<p class="page-nav">Next: <a href="#/employment">Employment →</a></p>`);
  return frag;
}

// ---------------------------------------------------------------------------
// Employment
// ---------------------------------------------------------------------------
export function viewEmployment() {
  const unemploymentChart = lineChart(
    EMPLOYMENT.unemployment.map((u) => ({ label: u.period, value: u.rate })),
    { title: "Open unemployment rate (TPT)", yMin: 4.5, yMax: 5.0 },
  );
  const workStatusChart = donutChart(
    EMPLOYMENT.workStatusFeb2025.map((w) => ({ label: w.status, value: w.share })),
    { title: "Work status of employed people, February 2025" },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Jobs</p>
    <h1>Employment</h1>
    <p class="lede">Unemployment is low by global standards — 4.75% in August 2026 —
    but nearly six in ten workers are in informal work, without a formal
    contract or social protection.</p></section>
  <section class="stat-grid">
    <div class="stat-card"><span class="stat-label">Unemployment, Aug 2026</span><span class="stat-value">4.75%</span><span class="stat-note">BPS</span></div>
    <div class="stat-card"><span class="stat-label">Unemployed, Aug 2025</span><span class="stat-value">7.46m</span><span class="stat-note">People, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Informal work, Feb 2025</span><span class="stat-value">59.40%</span><span class="stat-note">Of employed workers, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Average wage, Aug 2026</span><span class="stat-value">Rp3.42m</span><span class="stat-note">Per month, BPS</span></div>
  </section>
  <div class="chart-grid"></div>
  <section class="two-col">
    <div class="card"><h3>Who counts as unemployed?</h3>
      <p>The <strong>open unemployment rate (TPT)</strong> counts people who have no job
      and are looking for one, divided by the labour force. It does not count
      people who have stopped looking, or who work a few hours a week and want
      more — those are the <strong>underemployed</strong> (8.00% in February 2025).</p></div>
    <div class="card"><h3>Wages</h3>
      <p>The average monthly wage of employees was Rp3.33 million in August 2025
      and Rp3.42 million in August 2026. Labour force participation was 68.0%
      in 2025 (ILO modelled estimate, World Bank).</p></div>
  </section>`;
  const grid = frag.querySelector(".chart-grid");
  grid.appendChild(chartCard(
    "Unemployment rate, Feb 2024 – Aug 2026",
    "Open unemployment rate (TPT), percent of the labour force.",
    unemploymentChart,
  ));
  const donutCard = document.createElement("div");
  donutCard.className = "chart-card";
  donutCard.innerHTML = `<h3>How workers work, February 2025</h3><p class="muted">Share of employed people by work status. Source: BPS.</p>`;
  const donutWrap = document.createElement("div");
  donutWrap.className = "donut-wrap";
  donutWrap.appendChild(workStatusChart);
  donutWrap.insertAdjacentHTML("beforeend", `<ul class="legend">
    <li><span class="sw" style="background:#0f766e"></span>Full-time — 66.19%</li>
    <li><span class="sw" style="background:#d97706"></span>Part-time — 25.81%</li>
    <li><span class="sw" style="background:#94a3b8"></span>Underemployed — 8.00%</li>
  </ul>`);
  donutCard.appendChild(donutWrap);
  grid.appendChild(donutCard);
  frag.insertAdjacentHTML("beforeend", tableCard(
    "Unemployment rate",
    ["Period", "Rate (%)"],
    EMPLOYMENT.unemployment.map((u) => [`<strong>${esc(u.period)}</strong>`, u.rate.toFixed(2)]),
    "unemployment.csv",
    [["Period", "Rate (%)"], ...EMPLOYMENT.unemployment.map((u) => [u.period, u.rate])],
    "Source: BPS — Statistics Indonesia, Labour Force Situation (Sakernas) and press releases.",
  ));
  frag.insertAdjacentHTML("beforeend", `<p class="page-nav">Next: <a href="#/welfare">Welfare →</a></p>`);
  return frag;
}

// ---------------------------------------------------------------------------
// Welfare
// ---------------------------------------------------------------------------
export function viewWelfare() {
  const povertyChart = lineChart(
    WELFARE.poverty.map((p) => ({ label: p.period, value: p.rate })),
    { title: "Poverty rate, percent of population", yMin: 7.5, yMax: 9.0 },
  );
  const hdiChart = lineChart(
    WELFARE.hdi.map((h) => ({ label: String(h.year), value: h.hdi })),
    { title: "Human Development Index", yMin: 72, yMax: 77, format: (v) => v.toFixed(2) },
  );

  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Wellbeing</p>
    <h1>Welfare</h1>
    <p class="lede">Poverty has fallen steadily — 8.07% of people in March 2026, down from
    8.57% in September 2024 — and the Human Development Index keeps rising.
    But the gap between the best- and worst-off provinces is still 30 points.</p></section>
  <section class="stat-grid">
    <div class="stat-card"><span class="stat-label">Poverty, Mar 2026</span><span class="stat-value">8.07%</span><span class="stat-note">22.93 million people, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Poverty line, Mar 2025</span><span class="stat-value">Rp609,160</span><span class="stat-note">Per person per month, BPS</span></div>
    <div class="stat-card"><span class="stat-label">HDI, 2025</span><span class="stat-value">75.90</span><span class="stat-note">High category, BPS</span></div>
    <div class="stat-card"><span class="stat-label">Gini index, 2025</span><span class="stat-value">34.4</span><span class="stat-note">World Bank</span></div>
  </section>
  <div class="chart-grid"></div>
  <section class="two-col">
    <div class="card"><h3>What is the poverty line?</h3>
      <p>A person counts as poor if their monthly spending is below the poverty
      line — Rp609,160 per person in March 2025. The line covers a minimum
      basket of food (2,100 kcal a day) plus basic non-food needs.</p>
      <p>The World Bank's stricter international line — US$3.00 a day at 2021
      purchasing power — puts 3.7% of Indonesians in poverty in 2025.</p></div>
    <div class="card"><h3>What is the HDI?</h3>
      <p>The Human Development Index combines three things: a long and healthy
      life, knowledge, and a decent standard of living. Indonesia's 2025 score
      of 75.90 is in the "high" category (70–80).</p>
      <dl class="facts">
        ${WELFARE.hdiComponents2025.map((c) => `<div><dt>${esc(c.component)}</dt><dd><strong>${esc(c.value)}</strong></dd></div>`).join("")}
      </dl></div>
  </section>
  <section class="card"><h3>The provincial gap</h3>
    <p>DKI Jakarta scores 85.0 on the HDI — close to developed-country levels —
    while Papua Pegunungan scores 54.9. That 30-point gap is one of the widest
    inside any single country in Asia.</p>
    <p class="muted">Source: BPS, HDI by province 2025 (via ARC Institute atlas).</p></section>`;
  const grid = frag.querySelector(".chart-grid");
  grid.appendChild(chartCard(
    "Poverty rate, Sep 2024 – Mar 2026",
    "Percent of the population below the poverty line.",
    povertyChart,
  ));
  grid.appendChild(chartCard(
    "Human Development Index, 2020–2025",
    "BPS. The index runs from 0 to 100.",
    hdiChart,
  ));
  frag.insertAdjacentHTML("beforeend", tableCard(
    "Poverty and HDI",
    ["Period / Year", "Poverty (%)", "People in poverty (m)", "HDI"],
    [
      ["Sep 2024", "8.57", "—", "—"],
      ["Mar 2025", "8.47", "23.85", "—"],
      ["Sep 2025", "8.25", "23.36", "—"],
      ["Mar 2026", "8.07", "22.93", "—"],
      ["2020", "—", "—", "72.81"],
      ["2025", "—", "—", "75.90"],
    ],
    "poverty-hdi.csv",
    [["Period", "Poverty (%)", "People in poverty (million)", "HDI"],
      ["Sep 2024", 8.57, "", ""], ["Mar 2025", 8.47, 23.85, ""],
      ["Sep 2025", 8.25, 23.36, ""], ["Mar 2026", 8.07, 22.93, ""],
      ["2020", "", "", 72.81], ["2025", "", "", 75.9]],
    "Sources: BPS Poverty Profile releases and HDI release No. 104/11/Th. XXVIII.",
  ));
  frag.insertAdjacentHTML("beforeend", `<p class="page-nav">Next: <a href="#/charts">Compare charts →</a></p>`);
  return frag;
}

// ---------------------------------------------------------------------------
// Compare charts
// ---------------------------------------------------------------------------
// The six series a visitor can compare. main.js wires the two
// dropdowns to these keys and redraws both charts on every change.
export const COMPARE_SERIES = {
  population: {
    label: "Population (million)",
    data: POPULATION.census.map((c) => ({ label: String(c.year), value: c.pop })),
    format: (v) => v.toFixed(0) + "m",
  },
  gdpGrowth: {
    label: "GDP growth (% per year)",
    data: ECONOMY.growth.map((g) => ({ label: String(g.year), value: g.growth })),
    format: (v) => v.toFixed(2) + "%",
  },
  gdpLevel: {
    label: "GDP (Rp trillion)",
    data: ECONOMY.gdpLevels.map((g) => ({ label: String(g.year), value: g.gdp })),
    format: (v) => "Rp" + v.toLocaleString("en-US", { maximumFractionDigits: 0 }) + "tr",
  },
  inflation: {
    label: "Inflation, December yoy (%)",
    data: PRICES.decYoy.map((p) => ({ label: String(p.year), value: p.cpi })),
    format: (v) => v.toFixed(2) + "%",
  },
  poverty: {
    label: "Poverty rate (%)",
    data: WELFARE.poverty.map((p) => ({ label: p.period, value: p.rate })),
    format: (v) => v.toFixed(2) + "%",
  },
  hdi: {
    label: "Human Development Index",
    data: WELFARE.hdi.map((h) => ({ label: String(h.year), value: h.hdi })),
    format: (v) => v.toFixed(2),
  },
};

export function viewCharts() {
  const frag = document.createElement("div");
  const options = Object.entries(COMPARE_SERIES)
    .map(([key, series]) => `<option value="${key}">${esc(series.label)}</option>`)
    .join("");
  const optionsSecond = Object.entries(COMPARE_SERIES)
    .map(([key, series]) => `<option value="${key}"${key === "inflation" ? " selected" : ""}>${esc(series.label)}</option>`)
    .join("");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Tools</p>
    <h1>Compare charts</h1>
    <p class="lede">Pick any two indicators and compare their trends. Both series use the
    same verified figures as the rest of this site — the source for each one
    is listed under the chart.</p></section>
  <section class="card compare-card">
    <div class="compare-controls">
      <label>First indicator
        <select id="cmp-a">${options}</select>
      </label>
      <label>Second indicator
        <select id="cmp-b">${optionsSecond}</select>
      </label>
    </div>
    <div class="chart-grid compare-grid">
      <div class="chart-card"><h3 id="cmp-a-title"></h3><div class="chart-slot" id="cmp-a-chart"></div></div>
      <div class="chart-card"><h3 id="cmp-b-title"></h3><div class="chart-slot" id="cmp-b-chart"></div></div>
    </div>
    <p class="muted" id="cmp-note"></p>
  </section>
  <section class="card"><h3>Reading two charts together</h3>
    <p>Two lines moving together does not prove one caused the other. For
    example, GDP grew 5.11% in 2025 while inflation was 2.92% — fast growth
    with calm prices — but that says nothing by itself about what caused
    either number. Use the <a href="#/sources">sources page</a> to check each
    figure before quoting it.</p></section>
  <p class="page-nav">Back to <a href="#/">Overview →</a></p>`;
  return frag;
}

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------
export function viewSources() {
  const frag = document.createElement("div");
  frag.innerHTML = `
  <section class="page-head"><p class="eyebrow">Transparency</p>
    <h1>Sources</h1>
    <p class="lede">Every figure on this site comes from one of the sources below. If a
    number cannot be traced to a source, it is not on this site.</p></section>
  <section class="card"><h3>How we work</h3>
    <ul class="rules">
      <li><strong>Primary sources first.</strong> BPS — Statistics Indonesia is the source for almost everything; the World Bank for international comparisons.</li>
      <li><strong>Release, not just publisher.</strong> Each entry names the exact release and year, so you can find the same number again.</li>
      <li><strong>No estimates of our own.</strong> Where two sources disagree (for example life expectancy: 74.47 years from BPS vs 71.3 from the World Bank), we use the BPS figure and note the difference — the two use different methods.</li>
      <li><strong>Dates matter.</strong> "Latest" means the most recent release we found on 26 November 2026. Figures are revised by BPS in later releases.</li>
    </ul></section>
  <section class="card"><h3>Full source list</h3>
    <table class="data-table sources-table">
      <thead><tr><th>Dataset</th><th>Publisher</th><th>Release</th><th>Year</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.dataset)}${s.url ? ` <a href="${esc(s.url)}" rel="noopener">link</a>` : ""}</td><td>${esc(s.publisher)}</td><td>${esc(s.release)}</td><td>${esc(s.year)}</td></tr>`).join("")}</tbody>
    </table>
    <p class="muted">BPS publishes at <strong>bps.go.id</strong>; the World Bank's indicators at <strong>data.worldbank.org</strong>. The links in the table above point to the exact releases.</p>
  </section>
  <p class="page-nav">Back to <a href="#/">Overview →</a></p>`;
  return frag;
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------
export function viewNotFound() {
  const frag = document.createElement("div");
  frag.innerHTML = `<section class="page-head"><h1>Page not found</h1>
    <p class="lede">That page does not exist on this site.</p>
    <p><a href="#/">← Back to the overview</a></p></section>`;
  return frag;
}

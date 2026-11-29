// NusaData router and page controls.
//
// Hash routing only — there is no server side and no network. Every
// route is reached by a link in the header or from another page, and
// every control on a page does what its label says: the compare
// dropdowns redraw their charts, and the Download CSV buttons export
// the table they sit above.
import {
  viewOverview,
  viewPopulation,
  viewEconomy,
  viewPrices,
  viewEmployment,
  viewWelfare,
  viewCharts,
  viewSources,
  viewNotFound,
  COMPARE_SERIES,
} from "./views.js";
import { lineChart } from "./charts.js";

// Route name (the part after "#/") -> view function + page title.
const ROUTES = {
  "": { view: viewOverview, title: "Indonesia, in numbers — NusaData" },
  population: { view: viewPopulation, title: "Population — NusaData" },
  economy: { view: viewEconomy, title: "Economy — NusaData" },
  prices: { view: viewPrices, title: "Prices & inflation — NusaData" },
  employment: { view: viewEmployment, title: "Employment — NusaData" },
  welfare: { view: viewWelfare, title: "Welfare — NusaData" },
  charts: { view: viewCharts, title: "Compare charts — NusaData" },
  sources: { view: viewSources, title: "Sources — NusaData" },
};

const app = document.getElementById("app");

function routeFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : null;
}

function render() {
  const route = routeFromHash();
  const entry = route === null
    ? { view: viewNotFound, title: "Page not found — NusaData" }
    : ROUTES[route];
  document.title = entry.title;
  app.replaceChildren(entry.view());
  // Highlight the nav link for the page being shown.
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  if (route === "charts") setupCompare();
  window.scrollTo(0, 0);
}

// Build a CSV file from table rows and trigger a download of it.
// Values containing a comma, quote or newline are quoted per RFC 4180.
function saveCsv(filename, rows) {
  const text = rows
    .map((row) =>
      row
        .map((cell) => {
          const s = String(cell);
          return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        })
        .join(","),
    )
    .join("\n");
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// One delegated listener handles every Download CSV button on the
// site, so views only need the data-csv attributes.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-csv]");
  if (!button) return;
  try {
    saveCsv(button.dataset.csv, JSON.parse(button.dataset.csvRows));
  } catch (err) {
    // A broken CSV button must never break the page around it.
    console.error("CSV download failed", err);
  }
});

// The compare page: two dropdowns, two charts, one source note.
// Redraws both charts whenever either dropdown changes.
function setupCompare() {
  const firstSelect = document.getElementById("cmp-a");
  const secondSelect = document.getElementById("cmp-b");
  const firstTitle = document.getElementById("cmp-a-title");
  const secondTitle = document.getElementById("cmp-b-title");
  const firstSlot = document.getElementById("cmp-a-chart");
  const secondSlot = document.getElementById("cmp-b-chart");
  const note = document.getElementById("cmp-note");
  const sourceByKey = {
    population: "BPS censuses 1961–2020 and 2025 projection.",
    gdpGrowth: "BPS national accounts releases 2020–2026.",
    gdpLevel: "BPS national accounts; 2019–2022 levels via IMF / FRED.",
    inflation: "BPS monthly CPI releases.",
    poverty: "BPS Poverty Profile releases, Sep 2024 – Mar 2026.",
    hdi: "BPS Human Development Index releases 2020–2025.",
  };

  function redraw() {
    const first = COMPARE_SERIES[firstSelect.value];
    const second = COMPARE_SERIES[secondSelect.value];
    firstTitle.textContent = first.label;
    secondTitle.textContent = second.label;
    firstSlot.replaceChildren(
      lineChart(first.data, { title: first.label, format: first.format }),
    );
    secondSlot.replaceChildren(
      lineChart(second.data, {
        title: second.label,
        format: second.format,
        color: "#b45309",
      }),
    );
    note.textContent =
      "Sources — " + first.label + ": " + sourceByKey[firstSelect.value] +
      " " + second.label + ": " + sourceByKey[secondSelect.value];
  }

  firstSelect.addEventListener("change", redraw);
  secondSelect.addEventListener("change", redraw);
  redraw();
}

window.addEventListener("hashchange", render);
render();

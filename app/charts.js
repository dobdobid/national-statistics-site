// NusaData charts — hand-built inline SVG, no chart library, no
// network. Every function takes plain data and returns an <svg>
// element the view can drop into the page.
//
// All four chart types share one coordinate convention: a fixed
// viewBox width of 640, padding on every side, and the plotting area
// between the paddings. Text inside the SVG uses the page font.

const SVG_NS = "http://www.w3.org/2000/svg";
const CHART_W = 640;

// Small helper: create an SVG element with attributes and optional
// text content.
function svgEl(tag, attrs, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }
  if (text !== undefined) node.textContent = text;
  return node;
}

function fmtNum(value, decimals = 2) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// A bare <svg> with a title for screen readers.
function newSvg(width, height, title) {
  const svg = svgEl("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": title,
    class: "chart",
    preserveAspectRatio: "xMidYMid meet",
  });
  svg.appendChild(svgEl("title", {}, title));
  return svg;
}

// Evenly spaced axis ticks, endpoints included.
function axisTicks(min, max, count = 4) {
  const step = (max - min) / count;
  const ticks = [];
  for (let i = 0; i <= count; i++) ticks.push(min + step * i);
  return ticks;
}

// Draw the horizontal gridlines and their left-hand labels.
function drawGrid(svg, ticks, toY, width, padL, padR, format) {
  for (const tick of ticks) {
    svg.appendChild(svgEl("line", {
      x1: padL, x2: width - padR, y1: toY(tick), y2: toY(tick), class: "grid",
    }));
    svg.appendChild(svgEl("text", {
      x: padL - 8, y: toY(tick) + 4, class: "axis", "text-anchor": "end",
    }, format(tick)));
  }
}

// ---------------------------------------------------------------------------
// Vertical bars. `data` is [{label, value, proj?}]. `format` renders the
// value printed above each bar; `axisFormat` renders the y-axis ticks.
// The last bar can be highlighted in amber (used for the newest year).
// ---------------------------------------------------------------------------
export function barChart(data, options = {}) {
  const {
    title,
    height = 260,
    format = (v) => fmtNum(v),
    axisFormat = format,
    color = "#0f766e",
    highlightLast = false,
  } = options;

  const W = CHART_W, H = height;
  const padL = 56, padR = 12, padT = 14, padB = 30;
  const svg = newSvg(W, H, title);
  const values = data.map((d) => d.value);
  const top = Math.max(...values) * 1.08;
  const bottom = Math.min(0, Math.min(...values) * 1.08);
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const toY = (v) => padT + plotH - ((v - bottom) / (top - bottom)) * plotH;
  const toX = (i) => padL + (i + 0.5) * (plotW / data.length);
  const barW = Math.min(44, plotW / data.length - 18);

  drawGrid(svg, axisTicks(bottom, top), toY, W, padL, padR, axisFormat);
  svg.appendChild(svgEl("line", {
    x1: padL, x2: W - padR, y1: toY(0), y2: toY(0), class: "axis-line",
  }));

  data.forEach((d, i) => {
    const isLast = i === data.length - 1;
    svg.appendChild(svgEl("rect", {
      x: toX(i) - barW / 2,
      y: toY(Math.max(d.value, 0)),
      width: barW,
      height: Math.abs(toY(d.value) - toY(0)),
      rx: 3,
      class: "bar",
      fill: highlightLast && isLast ? "#d97706" : color,
    }));
    svg.appendChild(svgEl("text", {
      x: toX(i), y: toY(d.value) - 6, class: "bar-label", "text-anchor": "middle",
    }, format(d.value)));
    svg.appendChild(svgEl("text", {
      x: toX(i), y: H - 10, class: "axis", "text-anchor": "middle",
    }, d.label + (d.proj ? " *" : "")));
  });
  return svg;
}

// ---------------------------------------------------------------------------
// Line chart. `band` (optional) shades a horizontal range, e.g. an
// inflation target band, with its label tucked at the left so it never
// collides with the last point's value label on the right.
// ---------------------------------------------------------------------------
export function lineChart(data, options = {}) {
  const {
    title,
    height = 260,
    format = (v) => fmtNum(v) + "%",
    color = "#0f766e",
    yMin,
    yMax,
    band = null,
  } = options;

  const W = CHART_W, H = height;
  const padL = 56, padR = 12, padT = 14, padB = 30;
  const svg = newSvg(W, H, title);
  const values = data.map((d) => d.value);
  let low = yMin !== undefined ? yMin : Math.min(...values);
  let high = yMax !== undefined ? yMax : Math.max(...values);
  if (low === high) { low -= 1; high += 1; }
  // A little headroom so the top value label is not clipped.
  const pad = (high - low) * 0.12;
  low -= pad; high += pad;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const toY = (v) => padT + plotH - ((v - low) / (high - low)) * plotH;
  const toX = (i) => padL + (i / Math.max(1, data.length - 1)) * plotW;

  if (band) {
    const bandTop = toY(band.high);
    const bandBottom = toY(band.low);
    svg.appendChild(svgEl("rect", {
      x: padL,
      y: Math.min(bandTop, bandBottom),
      width: plotW,
      height: Math.abs(bandBottom - bandTop),
      class: "band",
    }));
    svg.appendChild(svgEl("text", {
      x: padL + 6,
      y: Math.min(bandTop, bandBottom) + 15,
      class: "band-label",
      "text-anchor": "start",
    }, band.label));
  }

  drawGrid(svg, axisTicks(low, high), toY, W, padL, padR, format);

  const points = data
    .map((d, i) => `${toX(i).toFixed(1)},${toY(d.value).toFixed(1)}`)
    .join(" ");
  svg.appendChild(svgEl("polyline", {
    points, class: "line", stroke: color, fill: "none",
  }));

  data.forEach((d, i) => {
    svg.appendChild(svgEl("circle", {
      cx: toX(i), cy: toY(d.value), r: 4.5, class: "dot", fill: color,
    }));
    // Keep the first and last labels inside the plot: anchor the
    // first to the left edge and the last to the right edge, both for
    // the value labels and for the x-axis labels.
    const isFirst = i === 0;
    const isLast = i === data.length - 1;
    const anchor = isFirst ? "start" : isLast ? "end" : "middle";
    const lx = isFirst ? toX(i) + 2 : isLast ? toX(i) - 2 : toX(i);
    svg.appendChild(svgEl("text", {
      x: lx, y: toY(d.value) - 10, class: "bar-label", "text-anchor": anchor,
    }, format(d.value)));
    svg.appendChild(svgEl("text", {
      x: lx, y: H - 10, class: "axis", "text-anchor": anchor,
    }, d.label));
  });
  return svg;
}

// ---------------------------------------------------------------------------
// Horizontal bars, for shares that can be negative (imports are
// subtracted from GDP, so their bar runs left from the zero line).
// ---------------------------------------------------------------------------
export function hbarChart(data, options = {}) {
  const { title, height = 240, format = (v) => fmtNum(v, 1) + "%" } = options;

  const W = CHART_W, H = height;
  const padL = 210, padR = 58, padT = 12, padB = 12;
  const svg = newSvg(W, H, title);
  const rowH = (H - padT - padB) / data.length;
  const extent = Math.max(...data.map((d) => Math.abs(d.value))) * 1.15;
  const toX = (v) => padL + ((v + extent) / (2 * extent)) * (W - padL - padR);
  const zero = toX(0);

  svg.appendChild(svgEl("line", {
    x1: zero, x2: zero, y1: padT, y2: H - padB, class: "axis-line",
  }));

  data.forEach((d, i) => {
    const midY = padT + rowH * i + rowH / 2;
    const left = Math.min(zero, toX(d.value));
    const width = Math.abs(toX(d.value) - zero);
    svg.appendChild(svgEl("rect", {
      x: left, y: midY - 11, width, height: 22, rx: 3,
      class: "bar", fill: d.value < 0 ? "#b45309" : "#0f766e",
    }));
    svg.appendChild(svgEl("text", {
      x: padL - 8, y: midY + 4, class: "axis", "text-anchor": "end",
    }, d.label));
    svg.appendChild(svgEl("text", {
      x: d.value < 0 ? left - 6 : left + width + 6,
      y: midY + 4,
      class: "bar-label",
      "text-anchor": d.value < 0 ? "end" : "start",
    }, format(d.value)));
  });
  return svg;
}

// ---------------------------------------------------------------------------
// Donut chart. `data` is [{label, value}] with values that add up to
// about 100. Each slice gets a percentage label just outside the ring.
// ---------------------------------------------------------------------------
export function donutChart(data, options = {}) {
  const { title, size = 260 } = options;

  const svg = newSvg(size, size, title);
  const cx = size / 2, cy = size / 2;
  const radius = 82, thickness = 30;
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const palette = ["#0f766e", "#d97706", "#94a3b8"];
  let walked = 0;

  data.forEach((d, i) => {
    const fraction = d.value / total;
    const startAngle = -Math.PI / 2 + walked * 2 * Math.PI;
    const endAngle = startAngle + fraction * 2 * Math.PI;
    walked += fraction;
    const largeArc = fraction > 0.5 ? 1 : 0;
    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);
    svg.appendChild(svgEl("path", {
      d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      stroke: palette[i % palette.length],
      "stroke-width": thickness,
      fill: "none",
    }));
    const midAngle = (startAngle + endAngle) / 2;
    svg.appendChild(svgEl("text", {
      x: cx + (radius + 34) * Math.cos(midAngle),
      y: cy + (radius + 34) * Math.sin(midAngle),
      class: "bar-label",
      "text-anchor": "middle",
    }, fmtNum(d.value, 2) + "%"));
  });

  svg.appendChild(svgEl("text", {
    x: cx, y: cy - 4, class: "donut-center", "text-anchor": "middle",
  }, "Feb 2025"));
  svg.appendChild(svgEl("text", {
    x: cx, y: cy + 16, class: "donut-center-sub", "text-anchor": "middle",
  }, "workers"));
  return svg;
}

export { fmtNum as niceNum };

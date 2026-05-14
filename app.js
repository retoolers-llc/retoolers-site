const offerings = [
  {
    offering: "Internal tools",
    what: "Ops consoles, approvals, CRUD, workflow automation",
    impact: "Replace spreadsheets + manual handoffs",
    timeline: "2–6 weeks",
  },
  {
    offering: "Customer portals",
    what: "Secure self-serve experiences for accounts",
    impact: "Reduce support load, improve retention",
    timeline: "4–10 weeks",
  },
  {
    offering: "Analytics dashboards",
    what: "KPIs, cohort views, drilldowns, exports",
    impact: "Faster decisions with one source of truth",
    timeline: "2–8 weeks",
  },
  {
    offering: "Admin panels",
    what: "Role-based controls + audit-ready actions",
    impact: "Safer operations at scale",
    timeline: "3–8 weeks",
  },
];

function renderOfferingsTable() {
  const tbody = document.querySelector("#offeringsTable tbody");
  if (!tbody) return;

  tbody.innerHTML = offerings
    .map(
      (row) => `
      <tr>
        <td><strong>${escapeHtml(row.offering)}</strong></td>
        <td>${escapeHtml(row.what)}</td>
        <td>${escapeHtml(row.impact)}</td>
        <td>${escapeHtml(row.timeline)}</td>
      </tr>
    `
    )
    .join("");
}

function renderChart() {
  const el = document.getElementById("trendChart");
  if (!el) return;

  // If Plotly didn't load, fail gracefully.
  if (!window.Plotly) {
    el.innerHTML = `<div class="muted" style="padding:12px">Chart library didn't load.</div>`;
    return;
  }

  const x = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
  const y = [18, 24, 33, 47, 62, 78, 92];

  const trace = {
    type: "scatter",
    mode: "lines",
    name: "Demand index",
    x,
    y,
    line: { color: "#3B82F6", width: 2 },
  };

  const layout = {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    margin: { l: 50, r: 20, t: 10, b: 50 },
    xaxis: { title: "Year", gridcolor: "rgba(255,255,255,0.06)", zeroline: false },
    yaxis: { title: "Demand index (proxy)", gridcolor: "rgba(255,255,255,0.06)", zeroline: false },
    font: { color: "rgba(229,231,235,0.92)" },
    showlegend: false,
  };

  const config = { displayModeBar: false, responsive: true };

  window.Plotly.newPlot(el, [trace], layout, config);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function init() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderOfferingsTable();
  renderChart();
}

document.addEventListener("DOMContentLoaded", init);
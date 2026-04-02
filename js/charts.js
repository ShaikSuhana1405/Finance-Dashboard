//  charts.js  –  Builds the two Chart.js charts on the dashboard
//  Requires: Chart.js loaded via CDN, data.js, app.js
// ============================================================

// ─── Colour palette used in both charts ──────────────────────
const CHART_COLORS = {
  income:    "#4caf89",   // green
  expense:   "#e07b5a",   // coral
  Food:      "#f4a261",
  Travel:    "#457b9d",
  Shopping:  "#9b59b6",
  Bills:     "#e9c46a",
  Freelance: "#4caf89",
  Salary:    "#2a9d8f",
  Health:    "#e76f51",
  Other:     "#adb5bd",
};

// ─── Shared chart defaults (clean look) ──────────────────────
Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.color = "#6b7280";

// ─── CHART 1: Monthly Income vs Expenses Line Chart ──────────

/**
 * Build a line chart showing income and expenses per month.
 * Called once on the dashboard page.
 */
function buildMonthlyChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  // Group transactions by month label (e.g. "Jan 2024")
  const monthlyData = {};

  appState.transactions.forEach(t => {
    const d = new Date(t.date + "T00:00:00");
    const label = d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

    if (!monthlyData[label]) {
      monthlyData[label] = { income: 0, expense: 0 };
    }
    monthlyData[label][t.type] += t.amount;
  });

  // Preserve chronological order by sorting on the first date found
  const labels = Object.keys(monthlyData).sort((a, b) => {
    return new Date(a) - new Date(b);
  });

  const incomeData  = labels.map(l => monthlyData[l].income);
  const expenseData = labels.map(l => monthlyData[l].expense);

  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Income",
          data: incomeData,
          borderColor: CHART_COLORS.income,
          backgroundColor: "rgba(76, 175, 137, 0.08)",
          tension: 0.4,         // smooth curve
          fill: true,
          pointBackgroundColor: CHART_COLORS.income,
          pointRadius: 5,
        },
        {
          label: "Expenses",
          data: expenseData,
          borderColor: CHART_COLORS.expense,
          backgroundColor: "rgba(224, 123, 90, 0.08)",
          tension: 0.4,
          fill: true,
          pointBackgroundColor: CHART_COLORS.expense,
          pointRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top" },
        tooltip: {
          callbacks: {
            label: ctx => " " + formatCurrency(ctx.raw),
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: val => "$" + val.toLocaleString(),
          },
          grid: { color: "rgba(0,0,0,0.05)" },
        },
        x: {
          grid: { display: false },
        },
      },
    },
  });
}

// ─── CHART 2: Category Spending Pie / Doughnut Chart ─────────

/**
 * Build a doughnut chart showing expense breakdown by category.
 * Called once on the dashboard page.
 */
function buildCategoryChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  // Sum expenses per category
  const categoryTotals = {};
  appState.transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

  const labels = Object.keys(categoryTotals);
  const values = labels.map(l => categoryTotals[l]);
  const colors = labels.map(l => CHART_COLORS[l] || CHART_COLORS.Other);

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: "#ffffff",
          hoverOffset: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "60%",             // makes it a doughnut
      plugins: {
        legend: {
          position: "right",
          labels: { padding: 16, usePointStyle: true },
        },
        tooltip: {
          callbacks: {
            label: ctx =>
              " " + ctx.label + ": " + formatCurrency(ctx.raw),
          },
        },
      },
    },
  });
}

// ─── Auto-build charts when the dashboard DOM is ready ────────
document.addEventListener("DOMContentLoaded", function () {
  buildMonthlyChart("monthly-chart");
  buildCategoryChart("category-chart");
});

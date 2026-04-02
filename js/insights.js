//  insights.js  –  Calculates and displays the 4 insight cards
//  Requires: data.js, app.js
// ============================================================

// ─── Helper: get only expense transactions ───
function getExpenses() {
  return appState.transactions.filter(t => t.type === "expense");
}

// ─── INSIGHT 1: Highest spending category ───
function getHighestCategory() {
  const expenses = getExpenses();
  if (expenses.length === 0) return { category: "N/A", total: 0 };

  // Add up all expenses per category
  const totals = {};
  expenses.forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });

  // Find which category has the biggest total
  let topCategory = "";
  let topAmount = 0;
  for (const [cat, amount] of Object.entries(totals)) {
    if (amount > topAmount) {
      topAmount = amount;
      topCategory = cat;
    }
  }
  return { category: topCategory, total: topAmount };
}

// ─── INSIGHT 2: Monthly comparison (last two full months) ─────
function getMonthlyComparison() {
  const expenses = getExpenses();

  // Group by "YYYY-MM" string so we can sort them
  const byMonth = {};
  expenses.forEach(t => {
    const key = t.date.slice(0, 7); // e.g. "2024-03"
    byMonth[key] = (byMonth[key] || 0) + t.amount;
  });

  const months = Object.keys(byMonth).sort(); // chronological
  if (months.length < 2) {
    return { currentMonth: months[0] || "N/A", previous: 0, current: 0, change: 0 };
  }

  const lastMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];
  const current  = byMonth[lastMonth];
  const previous = byMonth[prevMonth];
  const change   = ((current - previous) / previous) * 100; // % change

  return {
    currentMonth: lastMonth,
    prevMonth,
    current,
    previous,
    change: Math.round(change * 10) / 10, // one decimal place
  };
}

// ─── INSIGHT 3: Average monthly spending ───
function getAverageMonthlySpending() {
  const expenses = getExpenses();
  if (expenses.length === 0) return 0;

  // Count how many distinct months appear in the data
  const months = new Set(expenses.map(t => t.date.slice(0, 7)));
  const total  = expenses.reduce((sum, t) => sum + t.amount, 0);
  return Math.round(total / months.size);
}

// ─── INSIGHT 4: Spending pattern summary ──
function getSpendingPattern() {
  const expenses = getExpenses();
  if (expenses.length === 0) return { heaviest: "N/A", count: 0 };

  // Count how many transactions happened on each day of the week
  const dayCounts = [0, 0, 0, 0, 0, 0, 0]; // Sun=0 … Sat=6
  expenses.forEach(t => {
    const day = new Date(t.date + "T00:00:00").getDay();
    dayCounts[day]++;
  });

  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const maxIndex = dayCounts.indexOf(Math.max(...dayCounts));
  return { heaviest: dayNames[maxIndex], count: dayCounts[maxIndex] };
}

// ─── RENDER: inject insight cards into the page ──
function renderInsights() {
  const container = document.getElementById("insights-container");
  if (!container) return;

  const highCat   = getHighestCategory();
  const monthly   = getMonthlyComparison();
  const avgSpend  = getAverageMonthlySpending();
  const pattern   = getSpendingPattern();

  // Decide arrow & colour for the monthly change
  const changeIsUp = monthly.change > 0;
  const changeIcon = changeIsUp ? "↑" : "↓";
  const changeClass = changeIsUp ? "change-up" : "change-down";

  // Build the four insight cards as HTML strings
  const cards = [
    {
      icon: "🏆",
      title: "Highest Spending Category",
      value: highCat.category,
      detail: `Total spent: ${formatCurrency(highCat.total)}`,
      color: "#e07b5a",
    },
    {
      icon: "📅",
      title: "Monthly Comparison",
      value: `<span class="${changeClass}">${changeIcon} ${Math.abs(monthly.change)}%</span>`,
      detail: `${formatCurrency(monthly.previous)} → ${formatCurrency(monthly.current)}`,
      color: changeIsUp ? "#e07b5a" : "#4caf89",
    },
    {
      icon: "📊",
      title: "Avg Monthly Spending",
      value: formatCurrency(avgSpend),
      detail: `Across ${new Set(getExpenses().map(t => t.date.slice(0,7))).size} months`,
      color: "#457b9d",
    },
    {
      icon: "📆",
      title: "Busiest Spending Day",
      value: pattern.heaviest,
      detail: `${pattern.count} transactions on this weekday`,
      color: "#9b59b6",
    },
  ];

  // Write all cards into the page at once
  container.innerHTML = cards.map(card => `
    <div class="insight-card" style="--accent: ${card.color}">
      <div class="insight-icon">${card.icon}</div>
      <div class="insight-body">
        <p class="insight-title">${card.title}</p>
        <p class="insight-value">${card.value}</p>
        <p class="insight-detail">${card.detail}</p>
      </div>
    </div>
  `).join("");
}

// ─── Run when DOM is ready ───
document.addEventListener("DOMContentLoaded", renderInsights);

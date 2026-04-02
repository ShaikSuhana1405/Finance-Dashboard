// ============================================================
//  app.js  –  Core helper functions + shared UI logic
//  Every page loads this file after data.js
// ============================================================

// ─── 1. SUMMARY CALCULATIONS ─────────────────────────────────

/** Add up every income transaction */
function getTotalIncome(list) {
  return list
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

/** Add up every expense transaction */
function getTotalExpenses(list) {
  return list
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

/** Balance = income minus expenses */
function getBalance(list) {
  return getTotalIncome(list) - getTotalExpenses(list);
}

// ─── 2. FILTERING & SEARCHING ────────────────────────────────

/**
 * Search transactions by category name or amount.
 * Returns only the transactions that match the query.
 */
function searchTransactions(list, query) {
  const q = query.toLowerCase().trim();
  if (!q) return list;
  return list.filter(t =>
    t.category.toLowerCase().includes(q) ||
    String(t.amount).includes(q)
  );
}

/**
 * Keep only transactions in the chosen category.
 * "all" means no filter is applied.
 */
function filterByCategory(list, category) {
  if (!category || category === "all") return list;
  return list.filter(t => t.category === category);
}

/**
 * Sort a list of transactions.
 * @param {string} sortBy   – "date" | "amount"
 * @param {string} sortDir  – "asc"  | "desc"
 */
function sortTransactions(list, sortBy, sortDir) {
  return [...list].sort((a, b) => {
    let valA = sortBy === "amount" ? a.amount : new Date(a.date);
    let valB = sortBy === "amount" ? b.amount : new Date(b.date);
    if (valA < valB) return sortDir === "asc" ? -1 : 1;
    if (valA > valB) return sortDir === "asc" ?  1 : -1;
    return 0;
  });
}

/**
 * Run all active filters + sort in one go.
 * Returns the final list that should be displayed.
 */
function getFilteredTransactions() {
  let result = [...appState.transactions];
  result = searchTransactions(result, appState.filters.search);
  result = filterByCategory(result, appState.filters.category);
  result = sortTransactions(result, appState.filters.sortBy, appState.filters.sortDir);
  return result;
}

// ─── 3. ROLE-BASED UI ────────────────────────────────────────

/**
 * Show or hide admin controls depending on the current role.
 * Elements with class "admin-only" are hidden for viewers.
 * Elements with class "viewer-only" are hidden for admins.
 */
function applyRoleUI() {
  const isAdmin = appState.currentRole === "admin";

  // Toggle admin-only elements
  document.querySelectorAll(".admin-only").forEach(el => {
    el.style.display = isAdmin ? "" : "none";
  });

  // Toggle viewer-only elements
  document.querySelectorAll(".viewer-only").forEach(el => {
    el.style.display = isAdmin ? "none" : "";
  });

  // Update the role badge in the navbar
  const badge = document.getElementById("role-badge");
  if (badge) {
    badge.textContent = isAdmin ? "Admin" : "Viewer";
    badge.className = "role-badge " + (isAdmin ? "role-admin" : "role-viewer");
  }
}

// ─── 4. FORMAT HELPERS ───────────────────────────────────────

/** Turn a number into a currency string like "$1,234.56" */
function formatCurrency(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Turn "2024-03-15" into "Mar 15, 2024" */
function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

// ─── 5. SHARED INIT (runs on every page) ─────────────────────

/** Set up the role selector that lives in the navbar */
function initRoleSelector() {
  const selector = document.getElementById("role-selector");
  if (!selector) return;

  // Reflect whatever role is stored in state
  selector.value = appState.currentRole;

  selector.addEventListener("change", function () {
    appState.currentRole = this.value;  // update state
    applyRoleUI();                       // re-render controls
    // If transactions page is open, re-render the table too
    if (typeof renderTransactions === "function") renderTransactions();
  });

  applyRoleUI(); // apply immediately on page load
}

// Run init as soon as DOM is ready
document.addEventListener("DOMContentLoaded", initRoleSelector);

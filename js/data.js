//  data.js  –  All mock transaction data lives here
//  Keeping it separate makes it easy to swap in real API data
//  later without touching any other file.
// ============================================================

const transactions = [
  { id: 1,  date: "2024-01-05", amount: 3200, category: "Salary",   type: "income"  },
  { id: 2,  date: "2024-01-08", amount: 120,  category: "Food",     type: "expense" },
  { id: 3,  date: "2024-01-12", amount: 45,   category: "Travel",   type: "expense" },
  { id: 4,  date: "2024-01-15", amount: 200,  category: "Shopping", type: "expense" },
  { id: 5,  date: "2024-01-20", amount: 80,   category: "Bills",    type: "expense" },
  { id: 6,  date: "2024-01-25", amount: 500,  category: "Freelance",type: "income"  },
  { id: 7,  date: "2024-02-03", amount: 3200, category: "Salary",   type: "income"  },
  { id: 8,  date: "2024-02-07", amount: 95,   category: "Food",     type: "expense" },
  { id: 9,  date: "2024-02-11", amount: 310,  category: "Shopping", type: "expense" },
  { id: 10, date: "2024-02-14", amount: 60,   category: "Travel",   type: "expense" },
  { id: 11, date: "2024-02-18", amount: 150,  category: "Bills",    type: "expense" },
  { id: 12, date: "2024-02-22", amount: 700,  category: "Freelance",type: "income"  },
  { id: 13, date: "2024-03-01", amount: 3200, category: "Salary",   type: "income"  },
  { id: 14, date: "2024-03-05", amount: 180,  category: "Food",     type: "expense" },
  { id: 15, date: "2024-03-09", amount: 90,   category: "Travel",   type: "expense" },
  { id: 16, date: "2024-03-14", amount: 420,  category: "Shopping", type: "expense" },
  { id: 17, date: "2024-03-19", amount: 130,  category: "Bills",    type: "expense" },
  { id: 18, date: "2024-03-23", amount: 250,  category: "Health",   type: "expense" },
  { id: 19, date: "2024-03-27", amount: 850,  category: "Freelance",type: "income"  },
  { id: 20, date: "2024-03-30", amount: 50,   category: "Food",     type: "expense" },
  { id: 21, date: "2024-04-02", amount: 3200, category: "Salary",   type: "income"  },
  { id: 22, date: "2024-04-05", amount: 75,   category: "Food",     type: "expense" },
  { id: 23, date: "2024-04-10", amount: 200,  category: "Travel",   type: "expense" },
  { id: 24, date: "2024-04-15", amount: 100,  category: "Bills",    type: "expense" },
  { id: 25, date: "2024-04-20", amount: 380,  category: "Shopping", type: "expense" },
];

// ─── App-wide state object ───
// Everything the app needs to "remember" sits here.
// No globals scattered around – one place to look.
const appState = {
  transactions: [...transactions],   // copy so originals stay safe
  filters: {
    search: "",
    category: "all",
    sortBy: "date",
    sortDir: "desc",
  },
  currentRole: "viewer",             // "admin" or "viewer"
};

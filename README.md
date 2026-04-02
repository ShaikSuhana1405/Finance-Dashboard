**Finance Dashboard – Project Overview (Beginner Friendly)**

This is a small Personal Finance Dashboard I built using basic HTML, CSS, and JavaScript.
The main idea was to create a clean and simple interface where a user can track their income and expenses in the browser — without any backend or database.

Everything works using plain frontend code, so you can just open index.html and start using it.

**What This Project Does**

The dashboard helps you:

View your total balance, income, and expenses
See charts that compare monthly income vs expenses
Check which category you spend the most on
Browse all your transactions with search, filter, and sort features
Switch between Admin mode and Viewer mode

I tried to keep the design minimal, readable, and easy to understand.

**Tools & Technologies I Used**
HTML → for structuring the pages
CSS → for styling (Flexbox + Grid for layout)
JavaScript → for calculations, filters, rendering data
Chart.js (via CDN) → for the line chart and doughnut chart
Google Fonts → for a clean typography look

I didn’t use any frameworks because I wanted to learn how things work with pure JavaScript.

**How I Organized the Project**
finance-dashboard/
├── index.html           → Dashboard
├── transactions.html    → All transactions page
├── insights.html        → Insights and analytics
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── app.js
│   ├── charts.js
│   └── insights.js

Each file has its own purpose, and keeping things separate made the project easier to maintain.

**Main Features I Implemented**
------ Dashboard
Shows key summary numbers
Line chart (income vs expenses)
Doughnut chart (spending by category)
Recent transactions preview
------Transactions Page
Full table of transactions
Live search
Filter by category
Sort by date or amount
Add/Edit/Delete options (Admin only)
Viewer mode with read-only access
------ Insights Page
Highest spending category
Month-over-month comparison
Average spending
Most active spending day
Category-wise breakdown
**How the Data & UI Work**

Everything is stored in a simple JavaScript object called appState.
Whenever the user searches, filters, sorts, or changes role, the state updates and the UI re-renders.

This helped me understand the basic idea of state management without using React or other frameworks.

The role system is also fully UI-based:

Admin → all buttons visible
Viewer → only view access

I used CSS classes like .admin-only to show/hide buttons depending on the selected role.

**What I Learned While Building This**
How to structure and build a multi-page frontend project
How to use JavaScript to manipulate the DOM
How filtering, searching, and sorting work
How to update UI based on changing state
How to visualize data with Chart.js
How to write cleaner and more reusable code

It was a good hands-on practice project to improve my frontend basics.

**How to Use It**

Just open index.html in your browser — everything works right away.
You can also run it using VS Code Live Server for auto-reloads while editing.
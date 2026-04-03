## Finance Dashboard UI

This project is a responsive and interactive Finance Dashboard built to help users track and understand their financial activity in a simple and intuitive way.

The dashboard provides a clear overview of financial data through summary cards, visual charts, and a structured transactions table. Users can explore income and expenses, analyze spending patterns, and gain quick insights into their financial behavior.

### Key Features

* **Dashboard Overview**

  * Displays Total Balance, Income, and Expenses using summary cards
  * Includes visualizations such as:

    * Pie chart for spending breakdown by category
    * Line chart for balance trends over time

* **Transactions Management**

  * Tabular view of all transactions with date, category, amount, and type
  * Search functionality to quickly find transactions
  * Filter option to view income or expenses separately

* **Role-Based UI**

  * Viewer role: Can only view data
  * Admin role: Can manage data (e.g., delete transactions)
  * Role switching implemented via dropdown for demonstration

* **Insights Section**

  * Highlights highest spending category
  * Displays useful financial observations based on available data

* **State Management**

  * Managed using React hooks (`useState`)
  * Handles transactions data, filters, search, and role-based behavior

* **User Experience**

  * Clean and modern UI design
  * Responsive layout for different screen sizes
  * Smooth and intuitive interactions

### Tech Stack

* React.js
* CSS
* Chart.js (via react-chartjs-2)

### Overview

This project focuses on demonstrating frontend development skills including component structuring, state management, UI/UX design, and data visualization. The implementation uses mock data and is designed to showcase how a real-world financial dashboard interface can be built efficiently on the frontend.

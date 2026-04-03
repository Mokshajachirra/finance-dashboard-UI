import React, { useState } from "react";
import { transactions as initialData } from "./data/data";
import "./App.css";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
} from "chart.js";

import { Pie, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

function App() {
  const [data, setData] = useState(initialData);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // 💰 CALCULATIONS
  const income = data
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = data
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  // 🥧 PIE DATA
  const categoryData = {};
  data.forEach(t => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  const pieData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: ["#ff6384", "#36a2eb", "#ffce56", "#4caf50"],
      },
    ],
  };

  // 📈 LINE DATA
  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Balance Trend",
        data: [1000, 2000, 1500, balance],
        borderColor: "#36a2eb",
        fill: false,
      },
    ],
  };

  // 🔍 FILTER
  const filteredData = data.filter(t => {
    return (
      (filter === "all" || t.type === filter) &&
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  // 💡 INSIGHTS
  let highestCategory = "";
  let max = 0;

  for (let cat in categoryData) {
    if (categoryData[cat] > max) {
      max = categoryData[cat];
      highestCategory = cat;
    }
  }

  // 🔐 DELETE (ADMIN ONLY)
  const handleDelete = (id) => {
    setData(data.filter(t => t.id !== id));
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <h1>Finance Dashboard</h1>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <h3>Total Balance</h3>
          <p>₹ {balance}</p>
        </div>

        <div className="card">
          <h3>Income</h3>
          <p>₹ {income}</p>
        </div>

        <div className="card">
          <h3>Expenses</h3>
          <p>₹ {expense}</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts">
        <div className="card">
          <h3>Spending Breakdown</h3>
          <Pie data={pieData} />
        </div>

        <div className="card">
          <h3>Balance Trend</h3>
          <Line data={lineData} />
        </div>
      </div>

      {/* 💡 INSIGHTS */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Insights</h3>
        <p>You spend most on <b>{highestCategory}</b></p>
        <p>Total Expenses: ₹ {expense}</p>
      </div>

      {/* FILTER */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <h3>Transactions</h3>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
              {role === "admin" && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filteredData.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td>₹ {t.amount}</td>
                <td>{t.type}</td>

                {/* 🔐 ADMIN ACTION */}
                {role === "admin" && (
                  <td>
                    <button onClick={() => handleDelete(t.id)}>
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: "20px" }}>Current Role: {role}</p>

    </div>
  );
}

export default App;
import { useAuth } from "./context/AuthContext";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import "./features/auth/Auth.css";

import { useCallback, useEffect, useState } from "react";
import "./App.css";

import formatMoney from "./utils/formatCurrency";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./features/dashboard/SummaryCards";
import TransactionForm from "./features/transactions/TransactionForm";
import TransactionList from "./features/transactions/TransactionList";
import Charts from "./features/charts/Charts";
import MonthlyReport from "./features/reports/MonthlyReport";

import {
  getTransactions,
  saveTransaction,
  deleteTransaction,
} from "./services/transactionService";


const createEmptyForm = () => ({
  title: "",
  amount: "",
  type: "expense",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
});

function App() {

  const { user, token, logout } = useAuth();

  const [authMode, setAuthMode] = useState("login");

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(createEmptyForm);

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().getMonth()
  );

  const [selectedYear, setSelectedYear] = useState(
    new Date().getFullYear()
  );

  const loadTransactions = useCallback(async () => {
  try {
    setLoading(true);
    setError("");

    const data = await getTransactions();
    setTransactions(data);
  } catch (err) {
    setError(err.message || "Could not connect to the server.");
  } finally {
    setLoading(false);
  }
}, [token]);

useEffect(() => {
  if (token) {
    loadTransactions();
  } else {
    setTransactions([]);
    setLoading(false);
  }
}, [token, loadTransactions]);


  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpenses;

  const monthlyTransactions = transactions.filter((item) => {
    const date = new Date(item.date);

    return (
      date.getMonth() === Number(selectedMonth) &&
      date.getFullYear() === Number(selectedYear)
    );
  });

  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyExpenses = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlySavings = monthlyIncome - monthlyExpenses;

  // ==============================
  // CHART DATA - LAST 6 MONTHS
  // ==============================

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthTransactions = transactions.filter((item) => {
      const transactionDate = new Date(item.date);

      return (
        transactionDate.getMonth() === month &&
        transactionDate.getFullYear() === year
      );
    });

    return {
      month: date.toLocaleDateString("en-IN", {
        month: "short",
      }),

      income: monthTransactions
        .filter((item) => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0),

      expenses: monthTransactions
        .filter((item) => item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0),
    };
  });

  const expenseCategories = transactions
    .filter((item) => item.type === "expense")
    .reduce((categories, item) => {
      const category = item.category || "Other";

      categories[category] =
        (categories[category] || 0) + Number(item.amount);

      return categories;
    }, {});

  const expenseChartData = Object.entries(expenseCategories).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const chartColors = [
    "#6c63ff",
    "#22a06b",
    "#f59e0b",
    "#ef6b73",
    "#38a3d1",
    "#a855f7",
    "#64748b",
    "#e879a9",
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

 
  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      title: item.title,
      amount: String(item.amount),
      type: item.type,
      category: item.category,
      date: new Date(item.date).toISOString().slice(0, 10),
      notes: item.notes || "",
    });

    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(createEmptyForm());
    setError("");
  };

 
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !form.title.trim() ||
      !form.amount ||
      !Number.isFinite(Number(form.amount)) ||
      Number(form.amount) <= 0
    ) {
      setError("Enter a title and an amount greater than zero.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const transactionData = {
        ...form,
        title: form.title.trim(),
        amount: Number(form.amount),
        date: new Date(`${form.date}T12:00:00`).toISOString(),
      };

      const data = await saveTransaction(
        transactionData,
        editingId
      );

      if (editingId) {
        setTransactions((previous) =>
          previous.map((item) =>
            item._id === editingId ? data : item
          )
        );
      } else {
        setTransactions((previous) => [data, ...previous]);
      }

      handleCancelEdit();
    } catch (err) {
      setError(err.message || "Could not save transaction.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      setError("");

      await deleteTransaction(id);

      setTransactions((previous) =>
        previous.filter((item) => item._id !== id)
      );

      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      setError(err.message || "Could not delete transaction.");
    }
  };


  const handleExportCSV = () => {
    if (monthlyTransactions.length === 0) {
      alert("No transactions available for this month.");
      return;
    }

    const headers = [
      "Date",
      "Title",
      "Type",
      "Category",
      "Amount",
      "Notes",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = monthlyTransactions.map((item) => [
      new Date(item.date).toLocaleDateString("en-IN"),
      item.title,
      item.type,
      item.category,
      item.amount,
      item.notes || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const monthName = new Date(
      2000,
      selectedMonth,
      1
    ).toLocaleString("en-IN", { month: "long" });

    link.href = url;
    link.download = `MoneyMate_${monthName}_${selectedYear}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  if (!token) {
  return authMode === "login" ? (
    <Login onSwitch={() => setAuthMode("register")} />
  ) : (
    <Register onSwitch={() => setAuthMode("login")} />
  );
}

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <Header />

          <div className="user-actions">
            <span>Welcome, {user?.name}</span>

            <button type="button" onClick={logout}>
              Logout
            </button>
          </div>
        </header>

        {error && (
          <div className="error-message" role="alert">
            {error}

            <button
              type="button"
              onClick={() => setError("")}
            >
              ×
            </button>
          </div>
        )}

        <SummaryCards
          balance={balance}
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          formatMoney={formatMoney}
        />

        <section className="content-grid">
          <TransactionForm
            form={form}
            setForm={setForm}
            editingId={editingId}
            handleSubmit={handleSubmit}
            handleChange={handleChange}
            saving={saving}
            handleCancelEdit={handleCancelEdit}
          />

          <TransactionList
            transactions={transactions}
            loading={loading}
            loadTransactions={loadTransactions}
            formatMoney={formatMoney}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </section>

        <Charts
          monthlyData={monthlyData}
          expenseChartData={expenseChartData}
          chartColors={chartColors}
        />

        <MonthlyReport
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          monthlyIncome={monthlyIncome}
          monthlyExpenses={monthlyExpenses}
          monthlySavings={monthlySavings}
          monthlyTransactions={monthlyTransactions}
          formatMoney={formatMoney}
          handleExportCSV={handleExportCSV}
        />

        <footer>
          <span>MoneyMate</span> · Building healthier money habits, one day
          at a time.
        </footer>
      </main>
    </div>
  );
}

export default App;

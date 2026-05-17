import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

const API_URL = "http://localhost:5000";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [txRes, sumRes] = await Promise.all([
        fetch(`${API_URL}/transactions`),
        fetch(`${API_URL}/summary`),
      ]);
      const txData = await txRes.json();
      const sumData = await sumRes.json();
      setTransactions(txData);
      setSummary(sumData);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addTransaction = async (formData) => {
    try {
      const res = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await fetch(`${API_URL}/transactions/${id}`, { method: "DELETE" });
      fetchData();
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 FinanceFlow</h1>
        <p>Personal Finance Tracker</p>
      </header>
      <main className="app-main">
        <Dashboard summary={summary} />
        <div className="content-grid">
          <TransactionForm onAdd={addTransaction} />
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>
      </main>
    </div>
  );
}

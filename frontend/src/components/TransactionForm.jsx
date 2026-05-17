import { useState } from "react";

const CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Business", "Other"],
  expense: ["Food", "Transport", "Rent", "Utilities", "Entertainment", "Shopping", "Other"],
};

const defaultForm = { title: "", amount: "", type: "income", category: "Salary", date: "" };

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "type" ? { category: CATEGORIES[value][0] } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) {
      setError("Please fill in all fields with valid values.");
      return;
    }
    setError("");
    onAdd({ ...form, amount: parseFloat(form.amount) });
    setForm(defaultForm);
  };

  return (
    <div className="form-card">
      <h2>Add Transaction</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Monthly Salary"
          required
        />

        <label>Amount (₹)</label>
        <input
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          placeholder="0.00"
          min="0.01"
          step="0.01"
          required
        />

        <label>Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES[form.type].map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <label>Date</label>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />

        <button type="submit" className={`submit-btn ${form.type}`}>
          + Add {form.type === "income" ? "Income" : "Expense"}
        </button>
      </form>
    </div>
  );
}

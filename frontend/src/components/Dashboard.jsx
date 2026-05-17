export default function Dashboard({ summary }) {
  const cards = [
    { label: "Total Balance", value: summary.balance, color: summary.balance >= 0 ? "#22c55e" : "#ef4444", icon: "⚖️" },
    { label: "Total Income", value: summary.total_income, color: "#22c55e", icon: "📈" },
    { label: "Total Expenses", value: summary.total_expense, color: "#ef4444", icon: "📉" },
  ];

  return (
    <section className="dashboard">
      {cards.map((card) => (
        <div className="card" key={card.label}>
          <span className="card-icon">{card.icon}</span>
          <p className="card-label">{card.label}</p>
          <p className="card-value" style={{ color: card.color }}>
            ₹{card.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </div>
      ))}
    </section>
  );
}

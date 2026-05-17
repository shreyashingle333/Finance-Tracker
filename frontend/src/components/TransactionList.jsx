export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="list-card">
        <h2>Transactions</h2>
        <p className="empty-msg">No transactions yet. Add one!</p>
      </div>
    );
  }

  return (
    <div className="list-card">
      <h2>Transactions <span className="count">{transactions.length}</span></h2>
      <ul className="transaction-list">
        {transactions.map((tx) => (
          <li key={tx.id} className={`transaction-item ${tx.type}`}>
            <div className="tx-left">
              <span className="tx-title">{tx.title}</span>
              <span className="tx-meta">{tx.category} · {tx.date || "—"}</span>
            </div>
            <div className="tx-right">
              <span className="tx-amount">
                {tx.type === "income" ? "+" : "−"}₹{tx.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
              <button
                className="delete-btn"
                onClick={() => onDelete(tx.id)}
                title="Delete transaction"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

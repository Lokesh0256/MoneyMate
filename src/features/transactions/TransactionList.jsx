
import "./TransactionList.css";

function TransactionList({
  transactions,
  loading,
  loadTransactions,
  formatMoney,
  handleEdit,
  handleDelete,
}) {
  return (
    <article className="panel transactions-panel">
      <div className="panel-heading">
        <div>
          <h2>Recent transactions</h2>
          <p>Your latest income and expenses.</p>
        </div>

        <button
          className="refresh-button"
          type="button"
          onClick={loadTransactions}
          aria-label="Refresh transactions"
        >
          ↻
        </button>
      </div>

      {loading ? (
        <p className="empty-state">Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <div className="empty-state">
          <span>◎</span>
          <strong>No transactions yet</strong>
          <p>Add your first income or expense to get started.</p>
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((item) => (
            <div className="transaction-item" key={item._id}>
              <div className={`transaction-icon ${item.type}`}>
                {item.type === "income" ? "↙" : "↗"}
              </div>

              <div className="transaction-info">
                <strong>{item.title}</strong>
                <p>
                  {item.category} ·{" "}
                  {new Date(item.date).toLocaleDateString("en-IN")}
                </p>
              </div>

              <div className="transaction-amount">
                <strong className={item.type}>
                  {item.type === "income" ? "+" : "−"}
                  {formatMoney(item.amount)}
                </strong>

                <div className="transaction-actions">
                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default TransactionList;


import "./SummaryCards.css";

function SummaryCards({ balance, totalIncome, totalExpenses, formatMoney }) {
  return (
    <section className="summary-grid">
      <article className="summary-card balance-card">
        <div className="summary-top">
          <span>Available balance</span>
          <span className="summary-icon">₹</span>
        </div>

        <h2>{formatMoney(balance)}</h2>
        <p>Income minus expenses</p>
      </article>

      <article className="summary-card">
        <div className="summary-top">
          <span>Total income</span>
          <span className="summary-icon income-icon">↙</span>
        </div>

        <h2>{formatMoney(totalIncome)}</h2>
        <p className="positive">Money received</p>
      </article>

      <article className="summary-card">
        <div className="summary-top">
          <span>Total expenses</span>
          <span className="summary-icon expense-icon">↗</span>
        </div>

        <h2>{formatMoney(totalExpenses)}</h2>
        <p className="negative">Money spent</p>
      </article>
    </section>
  );
}

export default SummaryCards;

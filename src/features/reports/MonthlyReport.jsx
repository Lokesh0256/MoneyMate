
import "./MonthlyReport.css";

function MonthlyReport({
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  monthlyIncome,
  monthlyExpenses,
  monthlySavings,
  monthlyTransactions,
  formatMoney,
  handleExportCSV,
}) {
  return (
    <section className="panel monthly-report">
      <div className="panel-heading">
        <div>
          <h2>Monthly Financial Report</h2>
          <p>Track your income, expenses, and savings.</p>
        </div>

        <span className="panel-symbol">▤</span>
      </div>

      <div className="report-filters">
        <div>
          <label htmlFor="report-month">Select Month</label>

          <select
            id="report-month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
          >
            {Array.from({ length: 12 }, (_, index) => (
              <option key={index} value={index}>
                {new Date(2000, index, 1).toLocaleString("en-IN", {
                  month: "long",
                })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="report-year">Select Year</label>

          <select
            id="report-year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
          >
            {Array.from(
              { length: 6 },
              (_, index) => new Date().getFullYear() - 5 + index
            ).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="report-summary">
        <div className="report-card">
          <span>Monthly Income</span>
          <h3>{formatMoney(monthlyIncome)}</h3>
        </div>

        <div className="report-card">
          <span>Monthly Expenses</span>
          <h3>{formatMoney(monthlyExpenses)}</h3>
        </div>

        <div className="report-card">
          <span>Monthly Savings</span>
          <h3>{formatMoney(monthlySavings)}</h3>
        </div>
      </div>

      <button
        type="button"
        className="export-button"
        onClick={handleExportCSV}
      >
        ↓ Export Monthly Report
      </button>

      <p className="report-count">
        Showing {monthlyTransactions.length} transactions for{" "}
        {new Date(2000, selectedMonth, 1).toLocaleString("en-IN", {
          month: "long",
        })}{" "}
        {selectedYear}
      </p>
    </section>
  );
}

export default MonthlyReport;

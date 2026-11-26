import "./TransactionForm.css";
function TransactionForm({
  form,
  setForm,
  editingId,
  handleSubmit,
  handleChange,
  saving,
  handleCancelEdit,
}) {
  const expenseCategories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Entertainment",
    "Other",
  ];

  const incomeCategories = [
    "Salary",
    "Business",
    "Investment",
    "Gift",
    "Other",
  ];

  return (
    <article className="panel form-panel">
      <div className="panel-heading">
        <div>
          <h2>
            {editingId ? "Edit transaction" : "Add transaction"}
          </h2>

          <p>
            {editingId
              ? "Update the details of your transaction."
              : "Record your income or expenses."}
          </p>
        </div>

        <span className="panel-symbol">
          {editingId ? "✎" : "＋"}
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="type">Transaction type</label>

        <div className="type-switch">
          <button
            type="button"
            className={
              form.type === "expense"
                ? "selected expense-selected"
                : ""
            }
            onClick={() =>
              setForm((previous) => ({
                ...previous,
                type: "expense",
                category: expenseCategories.includes(previous.category)
                  ? previous.category
                  : "Food",
              }))
            }
          >
            − Expense
          </button>

          <button
            type="button"
            className={
              form.type === "income"
                ? "selected income-selected"
                : ""
            }
            onClick={() =>
              setForm((previous) => ({
                ...previous,
                type: "income",
                category: incomeCategories.includes(previous.category)
                  ? previous.category
                  : "Salary",
              }))
            }
          >
            + Income
          </button>
        </div>

        <label htmlFor="title">Title</label>

        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Monthly salary"
          required
        />

        <div className="form-row">
          <div>
            <label htmlFor="amount">Amount (₹)</label>

            <input
              id="amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label htmlFor="category">Category</label>

            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {(form.type === "income"
                ? incomeCategories
                : expenseCategories
              ).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label htmlFor="date">Date</label>

        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="notes">Notes (optional)</label>

        <textarea
          id="notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Add a short note..."
          rows="2"
        />

        <button
          className="submit-button"
          type="submit"
          disabled={saving}
        >
          {saving
            ? "Saving..."
            : editingId
              ? "Save changes"
              : "+ Add transaction"}
        </button>

        {editingId && (
          <button
            className="refresh-button"
            type="button"
            onClick={handleCancelEdit}
            disabled={saving}
          >
            Cancel edit
          </button>
        )}
      </form>
    </article>
  );
}

export default TransactionForm;

function Summary({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const count = expenses.length;

  const highest =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => Number(expense.amount)))
      : 0;

  return (
    <div className="summary">
      <div className="summary-card">
        <span>💰</span>
        <h3>Total Expenses</h3>
        <h2>₹{total.toFixed(2)}</h2>
      </div>

      <div className="summary-card">
        <span>📊</span>
        <h3>Number of Expenses</h3>
        <h2>{count}</h2>
      </div>

      <div className="summary-card">
        <span>📈</span>
        <h3>Highest Expense</h3>
        <h2>₹{highest.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Summary;
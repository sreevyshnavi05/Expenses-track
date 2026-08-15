function ExpenseCard({ expense, onDelete }) {
  return (
    <div className="expense-card">
      <div>
        <h3>{expense.title}</h3>

        <p>
          Category: <strong>{expense.category}</strong>
        </p>

        <p>
          Date:{" "}
          {new Date(expense.date).toLocaleDateString()}
        </p>

        {expense.description && (
          <p>{expense.description}</p>
        )}
      </div>

      <div className="expense-right">
        <h2>₹{expense.amount}</h2>

        <button
          className="delete-btn"
          onClick={() => onDelete(expense._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseCard;
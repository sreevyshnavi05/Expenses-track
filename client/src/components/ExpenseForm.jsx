import { useState } from "react";
import { addExpense } from "../services/expenseApi";

function ExpenseForm({ onExpenseAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newExpense = await addExpense({
        ...formData,
        amount: Number(formData.amount)
      });

      setMessage("Expense added successfully!");

      setFormData({
        title: "",
        amount: "",
        category: "Food",
        date: "",
        description: ""
      });

      if (onExpenseAdded) {
        onExpenseAdded(newExpense);
      }
    } catch (error) {
      console.error(error);
      setMessage("Failed to add expense");
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Expense</h2>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Expense Title</label>
        <input
          type="text"
          name="title"
          placeholder="Example: Lunch"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          min="0"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Education</option>
          <option>Entertainment</option>
          <option>Health</option>
          <option>Other</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Optional description"
          value={formData.description}
          onChange={handleChange}
        />

        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
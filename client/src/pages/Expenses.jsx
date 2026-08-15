import { useEffect, useState } from "react";
import ExpenseList from "../components/ExpenseList";
import {
  getExpenses,
  deleteExpense
} from "../services/expenseApi";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);

      setExpenses(
        expenses.filter((expense) => expense._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  const filteredExpenses = expenses.filter((expense) =>
    expense.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1>All Expenses</h1>

      <input
        className="search"
        type="text"
        placeholder="Search expenses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ExpenseList
        expenses={filteredExpenses}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Expenses;
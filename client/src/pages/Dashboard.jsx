import { useEffect, useState } from "react";
import Summary from "../components/Summary";
import ExpenseList from "../components/ExpenseList";
import {
  getExpenses,
  deleteExpense
} from "../services/expenseApi";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error("Failed to load expenses", error);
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
      console.error("Delete failed", error);
    }
  };

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <p className="subtitle">
        Track and manage your daily expenses.
      </p>

      <Summary expenses={expenses} />

      <section>
        <h2>Recent Expenses</h2>

        <ExpenseList
          expenses={expenses.slice(0, 5)}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}

export default Dashboard;
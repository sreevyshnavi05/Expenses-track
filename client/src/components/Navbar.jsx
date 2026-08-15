import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        💰 Expense Tracker
      </div>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/add-expense">Add Expense</Link>
        <Link to="/expenses">Expenses</Link>
      </div>
    </nav>
  );
}

export default Navbar;
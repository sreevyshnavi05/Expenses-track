import { useEffect, useState } from "react";
import Summary from "../components/Summary";
import ExpenseList from "../components/ExpenseList";
import {
  getExpenses,
  deleteExpense
} from "../services/expenseApi";

const communityUsers = [
  {
    id: 1,
    name: "Ariana Bell",
    role: "Travel creator",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    accent: "#8b5cf6"
  },
  {
    id: 2,
    name: "Daniel Lee",
    role: "Budget coach",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    accent: "#14b8a6"
  },
  {
    id: 3,
    name: "Maya Stone",
    role: "Lifestyle blogger",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80",
    accent: "#f59e0b"
  },
  {
    id: 4,
    name: "Noah Kim",
    role: "Design mentor",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    accent: "#ec4899"
  }
];

const featuredPosts = [
  {
    id: 1,
    author: "Ariana Bell",
    title: "Weekend city reset",
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80",
    caption:
      "Coffee, sunlight, and a fresh plan for the week ahead. Small rituals make a big difference.",
    likes: 1284,
    comments: 86
  },
  {
    id: 2,
    author: "Maya Stone",
    title: "Minimal living goals",
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
    caption:
      "Budgeting beautifully is not about deprivation, it is about intention and clarity.",
    likes: 967,
    comments: 52
  }
];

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
    <div className="page dashboard-shell">
      <header className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Your financial journal</span>
          <h1>Welcome back, Olivia</h1>
          <p>
            Build a smarter routine, track your spending, and stay inspired with your community.
          </p>
        </div>

        <div className="hero-profile">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
            alt="Profile"
          />
          <div>
            <strong>Olivia Green</strong>
            <span>Creative strategist</span>
          </div>
        </div>
      </header>

      <Summary expenses={expenses} />

      <section className="people-section panel-card">
        <div className="section-header">
          <div>
            <span className="eyebrow">Community</span>
            <h2>People you may know</h2>
          </div>
          <button className="action-btn ghost-btn">View all</button>
        </div>

        <div className="people-grid">
          {communityUsers.map((user) => (
            <div className="user-card" key={user.id}>
              <div className="user-avatar-wrap" style={{ background: user.accent }}>
                <img src={user.avatar} alt={user.name} />
              </div>
              <h3>{user.name}</h3>
              <p>{user.role}</p>
              <button className="action-btn primary-btn">Follow</button>
            </div>
          ))}
        </div>
      </section>

      <section className="posts-section panel-card">
        <div className="section-header">
          <div>
            <span className="eyebrow">Feed</span>
            <h2>Latest posts</h2>
          </div>
          <button className="action-btn ghost-btn">Explore</button>
        </div>

        <div className="posts-grid">
          {featuredPosts.map((post) => (
            <article className="post-card" key={post.id}>
              <div className="post-header">
                <div className="mini-avatar">
                  <img
                    src={communityUsers[(post.id + 1) % communityUsers.length].avatar}
                    alt={post.author}
                  />
                </div>
                <div>
                  <h3>{post.author}</h3>
                  <span>{post.title}</span>
                </div>
              </div>

              <img className="post-image" src={post.image} alt={post.title} />

              <div className="post-body">
                <p>{post.caption}</p>
              </div>

              <div className="post-meta">
                <span>♥ {post.likes}</span>
                <span>💬 {post.comments}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="expense-section panel-card">
        <div className="section-header">
          <div>
            <span className="eyebrow">Overview</span>
            <h2>Recent expenses</h2>
          </div>
        </div>

        <ExpenseList
          expenses={expenses.slice(0, 5)}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}

export default Dashboard;
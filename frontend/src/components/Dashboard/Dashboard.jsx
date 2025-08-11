import { useEffect } from "react";
import "./Dashboard.css";

const Dashboard = ({ onLogout,user }) => {
  const name = user?.name || "Guest";

  useEffect(() => {
    const fetchData = async () => {
        const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/getToken`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", 
        }
      );
      const data = await response.json();
      return data;
    }
    const userData = fetchData();
    console.log("User Data:", userData);

  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo">
            <h2>My App Dashboard</h2>
          </div>
          <div className="header-actions">
            <div className="user-profile">
              <span className="user-into">{name}</span>
            </div>
            <button onClick={onLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome to the Dashboard</h1>
          <p>Hello, {name}</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Total Users</h3>
            <div className="card-value">1,234 </div>
          </div>

          <div className="dashboard-card">
            <h3>Active Users</h3>
            <div className="card-value">789</div>
          </div>

          <div className="dashboard-card">
            <h3>Inactive Users</h3>
            <div className="card-value">456</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

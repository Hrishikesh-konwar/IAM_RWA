import { useNavigate } from "react-router-dom";
import "./Login.css";

import { useState, useEffect } from "react";

const Login = ({ isAuthenticated }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/login`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      console.log("data", data);

      if (response.ok) {
        window.location.href = data.url;
      } else {
        setError(data.message || "Login failed");
      }

      // navigate("/dashboard");
      // onLogin();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Welcome</h2>
        <p>Click below to sign in to your dashboard</p>
        {error && <div className="error-message">{error}</div>}
        <button
          onClick={handleLogin}
          className="login-button"
          disabled={loading}
        >
          {loading ? "Signing in..." : "One Click Login"}
        </button>
        <div className="login-features">
          <p>One-click authentication</p>
        </div>
      </div>
    </div>
  );
};

export default Login;

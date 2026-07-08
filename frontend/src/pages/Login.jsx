import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {

        localStorage.setItem(
          "userId",
          data.user.id
        );

        localStorage.setItem(
          "username",
          data.user.username
        );

        localStorage.setItem(
          "email",
          data.user.email
        );

        navigate("/dashboard");

      } else {

        alert(data.message);

      }

    } catch (error) {

      alert("Server Connection Failed");

    }

  };

  return (

    <div className="login-container">

      {/* LEFT SIDE */}

      <div className="left-section">

  

  <h1>Conzura</h1>

  <h3>Smart Stock Portfolio Tracker</h3>

  <p>
    Conzura is an advanced stock portfolio
    management platform that helps investors
    monitor investments, analyze risk,
    track live market prices and receive
    AI-powered stock recommendations.
  </p>

  <div className="features">

    <div>📈 Live Market Updates</div>

    <div>🤖 AI Stock Predictions</div>

    <div>📊 Portfolio Analytics</div>

    <div>⚠️ Risk Analysis</div>

    <div>⭐ Watchlist Management</div>

    <div>📂 Export PDF & Excel</div>

    <div>🔔 Real-Time Alerts</div>

    <div>💹 Profit & Loss Tracking</div>

  </div>

</div>

      {/* RIGHT SIDE */}

      <div className="login-card">

        <img
          src="/logo.jpeg"
          alt="logo"
          className="logo"
        />

        <h1 className="card-title">
    Conzura
  </h1>

        <p className="card-subtitle">
    Stock Portfolio Tracker
  </p>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Sign in to continue
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Sign In
          </button>

        </form>

        <p className="register-text">

          Don't have an account?

          <span
            onClick={() =>
              navigate("/register")
            }
          >
            Sign Up
          </span>

        </p>

      </div>

    </div>
  );
}

export default Login;
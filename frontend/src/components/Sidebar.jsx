import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaThLarge,
  FaBriefcase,
  FaStar,
  FaGlobe,
  FaChartLine,
  FaFileAlt,
  
  FaUser,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

import logo from "../assets/logo.jpeg";

function Sidebar() {

  const navigate = useNavigate();
  const [marketStatus, setMarketStatus] =
  useState("");

const [timeLeft, setTimeLeft] =
  useState("");

useEffect(() => {
  const updateMarketTime = () => {
    const now = new Date();

    const openTime = new Date();
    openTime.setHours(9, 15, 0, 0);

    const closeTime = new Date();
    closeTime.setHours(15, 30, 0, 0);

    let diff;

    if (
      now >= openTime &&
      now <= closeTime
    ) {
      setMarketStatus("Market Open");

      diff = closeTime - now;
    } else {
      setMarketStatus("Market Closed");

      if (now > closeTime) {
        openTime.setDate(
          openTime.getDate() + 1
        );
      }

      diff = openTime - now;
    }

    const hours = Math.floor(
      diff / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (diff / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (diff / 1000) % 60
    );

    setTimeLeft(
      `${String(hours).padStart(
        2,
        "0"
      )}:${String(minutes).padStart(
        2,
        "0"
      )}:${String(seconds).padStart(
        2,
        "0"
      )}`
    );
  };

  updateMarketTime();

  const interval =
    setInterval(updateMarketTime, 1000);

  return () =>
    clearInterval(interval);
}, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="sidebar">

      <div className="brand">

        <img
          src={logo}
          alt="Conzura"
          className="brand-logo"
        />

        <div>
          <h2>Conzura</h2>
          <p>Stock Portfolio Tracker</p>
        </div>

      </div>

      <ul>

        <li>
          <Link to="/dashboard">
            <FaThLarge />
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/portfolio">
            <FaBriefcase />
            Portfolio
          </Link>
        </li>

        <li>
          <Link to="/watchlist">
            <FaStar />
            Watchlist
          </Link>
        </li>

        <li>
          <Link to="/market">
            <FaGlobe />
            Market
          </Link>
        </li>
        
  

        <li>
          <Link to="/predictions">
            <FaChartLine />
            Predictions
          </Link>
        </li>

        <li>
          <Link to="/reports">
            <FaFileAlt />
            Reports
          </Link>
        </li>

        

        <li>
          <Link to="/profile">
            <FaUser />
            Profile
          </Link>
        </li>

        <li>
          <Link to="/settings">
            <FaCog />
            Settings
          </Link>
        </li>

        <li onClick={logout}>
          <FaSignOutAlt />
          Logout
        </li>

      </ul>

      <div className="sidebar-card">

        <img
          src={logo}
          alt="logo"
          className="small-logo"
        />

        <h3>Conzura</h3>

        <p>
          Smart Decisions.
          <br />
          Stronger Portfolio.
        </p>

      </div>
      <div className="market-status-card">
  <h4>Market Status</h4>

  <div className="market-open">
    <span
      className={
        marketStatus ===
        "Market Open"
          ? "dot green"
          : "dot red"
      }
    ></span>

    {marketStatus}
  </div>

  <p>
    {marketStatus === "Market Open"
      ? "Next Close"
      : "Next Open"}
  </p>

  <h3>{timeLeft}</h3>
</div>

    </div>
  );
}

export default Sidebar;
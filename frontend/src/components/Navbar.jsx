import React, { useState, useEffect } from "react";
import {
  FaBell,
  FaMoon,
  FaSun
} from "react-icons/fa";

const Navbar = ({
  search,
  setSearch
}) => {

  const username =
    localStorage.getItem("username") || "Guest";

  const email =
    localStorage.getItem("email") || "";

  const [showNotifications,
    setShowNotifications] =
    useState(false);

  const [darkMode,
    setDarkMode] =
    useState(
      localStorage.getItem("theme") !== "light"
    );

  const notifications = [
    "AAPL increased 2.5%",
    "TSLA dropped 1.8%",
    "Portfolio updated"
  ];

  useEffect(() => {

    if (darkMode) {

      document.body.classList.add(
        "dark-theme"
      );

      document.body.classList.remove(
        "light-theme"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.body.classList.add(
        "light-theme"
      );

      document.body.classList.remove(
        "dark-theme"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [darkMode]);

  const logout = () => {

    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    window.location.href = "/login";
  };

  return (

    <div className="navbar">

      {/* Search */}

      <input
        type="text"
        className="navbar-search"
        placeholder="🔍 Search stocks, symbols..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="profile">

        {/* Notifications */}

        <div
          className="notification"
          onClick={() =>
            setShowNotifications(
              !showNotifications
            )
          }
        >
          <FaBell />

          <span className="badge">
            {notifications.length}
          </span>

          {showNotifications && (

            <div className="notification-box">

              <h4>Notifications</h4>

              {notifications.map(
                (item, index) => (

                  <p key={index}>
                    {item}
                  </p>

                )
              )}

            </div>

          )}
        </div>

        {/* Theme Toggle */}

        <div
          className="theme-toggle"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {
            darkMode
              ? <FaSun />
              : <FaMoon />
          }
        </div>

        {/* Avatar */}

        <div
          className="avatar"
          style={{
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            background: "#2563eb",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "18px"
          }}
        >
          {username.charAt(0).toUpperCase()}
        </div>

        {/* User Info */}

        <div>

          <h4 style={{ margin: 0 }}>
            {username}
          </h4>

          <p
            style={{
              margin: 0,
              fontSize: "12px",
              color: "#94a3b8"
            }}
          >
            {email}
          </p>

        </div>

        {/* Logout */}

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>

  );
};

export default Navbar;
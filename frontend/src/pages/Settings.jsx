import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  FaCog,
  FaBell,
 
  FaGlobe,
  FaSave,
  FaTrash,
  FaSync
} from "react-icons/fa";

import "./Settings.css";

function Settings() {
  const [darkMode, setDarkMode] =
    useState(true);

  const [priceAlerts, setPriceAlerts] =
    useState(true);

  const [marketSummary, setMarketSummary] =
    useState(true);

  const [portfolioUpdates, setPortfolioUpdates] =
    useState(true);

  const saveSettings = () => {
    localStorage.setItem(
      "darkMode",
      darkMode
    );

    localStorage.setItem(
      "priceAlerts",
      priceAlerts
    );

    localStorage.setItem(
      "marketSummary",
      marketSummary
    );

    localStorage.setItem(
      "portfolioUpdates",
      portfolioUpdates
    );

    alert("Settings Saved Successfully");
  };

  const clearCache = () => {
    localStorage.clear();
    alert("Cache Cleared");
  };

  return (
    <div className="settings-layout">
      <Sidebar />

      <div className="settings-content">

        <div className="settings-header">
          <h1>Settings</h1>

          <p>
            Manage your application
            preferences and account
            settings
          </p>
        </div>

        <div className="settings-grid">

          {/* General Settings */}

          <div className="settings-card">
            <h2>
              <FaCog />
              General Settings
            </h2>

            <div className="setting-item">
              <span>Dark Mode</span>

              <input
                type="checkbox"
                checked={darkMode}
                onChange={() =>
                  setDarkMode(
                    !darkMode
                  )
                }
              />
            </div>

            <div className="setting-item">
              <span>Language</span>

              <select>
                <option>
                  English
                </option>

                <option>
                  Telugu
                </option>

                <option>
                  Hindi
                </option>
              </select>
            </div>

            <button
              className="save-btn"
              onClick={saveSettings}
            >
              <FaSave />
              Save Changes
            </button>
          </div>

          {/* Notifications */}

          <div className="settings-card">
            <h2>
              <FaBell />
              Notification Settings
            </h2>

            <div className="setting-item">
              <span>
                Price Alerts
              </span>

              <input
                type="checkbox"
                checked={priceAlerts}
                onChange={() =>
                  setPriceAlerts(
                    !priceAlerts
                  )
                }
              />
            </div>

            <div className="setting-item">
              <span>
                Daily Market Summary
              </span>

              <input
                type="checkbox"
                checked={
                  marketSummary
                }
                onChange={() =>
                  setMarketSummary(
                    !marketSummary
                  )
                }
              />
            </div>

            <div className="setting-item">
              <span>
                Portfolio Updates
              </span>

              <input
                type="checkbox"
                checked={
                  portfolioUpdates
                }
                onChange={() =>
                  setPortfolioUpdates(
                    !portfolioUpdates
                  )
                }
              />
            </div>

            <button
              className="save-btn"
              onClick={saveSettings}
            >
              <FaSave />
              Save Changes
            </button>
          </div>

          {/* Region Settings */}

          <div className="settings-card">
            <h2>
              <FaGlobe />
              Region Settings
            </h2>

            <div className="setting-item">
              <span>Currency</span>

              <select>
                <option>
                  INR ₹
                </option>

                <option>
                  USD $
                </option>
              </select>
            </div>

            <div className="setting-item">
              <span>
                Time Zone
              </span>

              <select>
                <option>
                  Asia/Kolkata
                </option>

                <option>
                  UTC
                </option>
              </select>
            </div>

            <button
              className="save-btn"
              onClick={saveSettings}
            >
              <FaSave />
              Save Changes
            </button>
          </div>

          {/* Data Settings */}

          <div className="settings-card">
            <h2>
              <FaSync />
              Data & Sync
            </h2>

            <button className="sync-btn">
              Sync Portfolio
            </button>

            <button
              className="clear-btn"
              onClick={clearCache}
            >
              <FaTrash />
              Clear Cache
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;
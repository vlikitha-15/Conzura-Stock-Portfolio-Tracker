import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaShieldAlt,
  FaWallet,
  FaChartLine,
  FaExchangeAlt,
  FaCheckCircle,
  FaEdit,
  FaLock,
  FaBell,
  FaDownload
} from "react-icons/fa";

import "./Profile.css";

function Profile() {
  const [showEdit, setShowEdit] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [notifications, setNotifications] =
    useState(true);

  const username =
    localStorage.getItem("username") ||
    "Conzura User";

  const email =
    localStorage.getItem("email") ||
    "conzura@groups.in";

  const downloadLog = () => {
    const activities = [
      "Login Successful",
      "Profile Updated",
      "Password Changed",
      "New Stock Added",
      "Notifications Updated"
    ];

    const blob = new Blob(
      [activities.join("\n")],
      {
        type: "text/plain"
      }
    );

    const link =
      document.createElement("a");

    link.href =
      URL.createObjectURL(blob);

    link.download =
      "Conzura_Activity_Log.txt";

    link.click();
  };

  return (
    <div className="profile-layout">
      <Sidebar />

      <div className="profile-content">

        {/* Header */}


        <div className="profile-header">
          <h1>My Profile</h1>

          <p>
            Manage your personal information
            and account settings
          </p>
        </div>

        {/* Top Grid */}

        <div className="profile-top-grid">

          {/* Profile Overview */}
          

          <div className="profile-card">

            <h2>Profile Overview</h2>

            <div className="profile-overview">

              <h2>{username}</h2>

              <p>{email}</p>

              <p>📞 +91 9876543210</p>

              <p>📍 India</p>

              <p>Member Since May 2026</p>

              <button className="verified-btn">
                <FaCheckCircle />
                Verified Account
              </button>

            </div>

          </div>

          {/* Account Summary */}

          <div className="profile-card">

            <h2>Account Summary</h2>

            <div className="summary-grid">

              <div className="summary-box blue">
                <FaWallet />
                <h3>₹4,58,230</h3>
                <p>Total Portfolio</p>
              </div>

              <div className="summary-box green">
                <FaWallet />
                <h3>₹3,75,000</h3>
                <p>Total Invested</p>
              </div>

              <div className="summary-box purple">
                <FaChartLine />
                <h3>₹83,230</h3>
                <p>Profit / Loss</p>
              </div>

              <div className="summary-box orange">
                <FaExchangeAlt />
                <h3>28</h3>
                <p>Transactions</p>
              </div>

            </div>

          </div>

          {/* Quick Actions */}

          <div className="profile-card">

            <h2>Quick Actions</h2>

            <div
              className="action-item"
              onClick={() =>
                setShowEdit(true)
              }
            >
              <FaEdit />
              Edit Profile
            </div>

            <div
              className="action-item"
              onClick={() =>
                setShowPassword(true)
              }
            >
              <FaLock />
              Change Password
            </div>

            <div
              className="action-item"
              onClick={() =>
                setNotifications(
                  !notifications
                )
              }
            >
              <FaBell />
              Notification Settings

              <span
                style={{
                  marginLeft: "auto"
                }}
              >
                {notifications
                  ? "ON"
                  : "OFF"}
              </span>
            </div>

            <div
              className="action-item"
              onClick={downloadLog}
            >
              <FaDownload />
              Download Activity Log
            </div>

          </div>

        </div>

        {/* Bottom Grid */}

        <div className="profile-bottom-grid">

          {/* Personal Info */}

          <div className="profile-card">

            <h2>Personal Information</h2>

            <div className="info-item">
              <FaUser />
              <span>Full Name</span>
              <strong>{username}</strong>
            </div>

            <div className="info-item">
              <FaEnvelope />
              <span>Email</span>
              <strong>{email}</strong>
            </div>

            <div className="info-item">
              <FaPhone />
              <span>Mobile</span>
              <strong>
                +91 9876543210
              </strong>
            </div>

            <div className="info-item">
              <FaCalendarAlt />
              <span>DOB</span>
              <strong>
                30 Oct 2010
              </strong>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt />
              <span>Country</span>
              <strong>India</strong>
            </div>

          </div>

          {/* Account Details */}

          <div className="profile-card">

            <h2>Account Details</h2>

            <div className="info-item">
              <span>Account ID</span>
              <strong>
                CONZURA123456
              </strong>
            </div>

            <div className="info-item">
              <span>Account Type</span>
              <strong>Premium</strong>
            </div>

            <div className="info-item">
              <span>Currency</span>
              <strong>INR ₹</strong>
            </div>

            <div className="info-item">
              <span>Language</span>
              <strong>English</strong>
            </div>

            <div className="info-item">
              <span>Time Zone</span>
              <strong>
                Asia/Kolkata
              </strong>
            </div>

            <div className="info-item">
              <FaShieldAlt />
              <span>Status</span>

              <strong className="active">
                Active
              </strong>
            </div>

          </div>

          {/* Recent Activity */}

          <div className="profile-card">

            <h2>Recent Activity</h2>

            <div className="activity-item">
              ✅ Login Successful
            </div>

            <div className="activity-item">
              ✏️ Profile Updated
            </div>

            <div className="activity-item">
              🔒 Password Changed
            </div>

            <div className="activity-item">
              📈 New Stock Added
            </div>

            <div className="activity-item">
              🔔 Notifications Updated
            </div>

          </div>

        </div>

        {/* Edit Profile Modal */}

        {showEdit && (
          <div className="modal">
            <div className="modal-content">

              <h2>Edit Profile</h2>

              <input
                type="text"
                defaultValue={username}
              />

              <input
                type="email"
                defaultValue={email}
              />

              <button
                onClick={() =>
                  setShowEdit(false)
                }
              >
                Save Changes
              </button>

            </div>
          </div>
        )}

        {/* Change Password Modal */}

        {showPassword && (
          <div className="modal">
            <div className="modal-content">

              <h2>
                Change Password
              </h2>

              <input
                type="password"
                placeholder="Old Password"
              />

              <input
                type="password"
                placeholder="New Password"
              />

              <button
                onClick={() =>
                  setShowPassword(false)
                }
              >
                Update Password
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Profile;
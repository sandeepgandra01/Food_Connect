import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function ProfileDashboard() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user)

  if (!token) {
    return (
      <div className="dashboard-container">
        <h2>Please login first</h2>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="dashboard-container">

      {/* Welcome Section */}
      <div className="dashboard-header">
        <h1>Welcome👋</h1>
        <p>You are logged in as <strong>{user.role}</strong></p>
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        <h3>👤 Profile Information</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      {/* Role Based Actions */}
      <div className="dashboard-actions">

        {user.role === "donor" && (
          <>
            <button className="dashboard-btn">
              ➕ Add Food Donation
            </button>

            <button className="dashboard-btn">
              📋 View My Donations
            </button>
          </>
        )}

        {user.role === "ngo" && (
          <>
            <button className="dashboard-btn">
              📦 View Available Donations
            </button>

            <button className="dashboard-btn">
              🤝 Accept Donation
            </button>
          </>
        )}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default ProfileDashboard;
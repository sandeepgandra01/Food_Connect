import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";
import GetDonations from "./Getdonations.js";

function ProfileDashboard() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const role = localStorage.getItem("role")
  console.log("Inside dashboard", user, role)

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
        <p>You are logged in as <strong>{role}</strong></p>
        
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        <h3>👤 Profile Information</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {role}</p>
      </div>

      {/* Role Based Actions */}
      <div className="dashboard-actions">

        {role === "donor" && (
          <>
          <h3>You have donated {user.totalQuantityDonated} kgs</h3>
            <button className="dashboard-btn" onClick={()=>navigate('/add-donation')}>
              ➕ Add Food Donation
            </button>

            <button className="dashboard-btn" onClick={()=>{navigate('/my-donations')}}>
              📋 View My Donations
            </button>
          </>
        )}

        {role === "ngo" && (
          <>
            <button className="dashboard-btn" onClick={()=>navigate("/all-donations")}>
              📦 View Available Donations
            </button>

            <button className="dashboard-btn" onClick={()=>navigate('')}>
              🤝 Accepted Donation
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
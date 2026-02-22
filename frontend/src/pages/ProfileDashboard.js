import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaDonate,
  FaHandsHelping,
  FaSignOutAlt,
  FaHome
} from "react-icons/fa";
import axios from "axios";
import './dashboard.css';

function ProfileDashboard() {
  const navigate = useNavigate();
  const [pending, setPending] = useState([]);
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const role = localStorage.getItem("role");

  // Add special class only when dashboard is active
  useEffect(() => {
    document.body.classList.add("dashboard-page");
    fetchPending();
    return () => {
      document.body.classList.remove("dashboard-page");
    };
  }, []);

  if (!token) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Please login first
      </h2>
    );
  }

const fetchPending = async () => {
  try {
    const token = localStorage.getItem("token");

    const endpoint =
      role === "donor"
        ? "http://localhost:3001/donation/pending-donor"
        : "http://localhost:3001/donation/pending-ngo";

    const res = await axios.get(endpoint, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setPending(res.data);

  } catch (err) {
    console.log(err.message);
  }
};

const handleComplete = async (id) => {
  const confirmComplete = window.confirm(
    "Are you sure you completed this pickup?"
  );

  if (!confirmComplete) return;

  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:3001/donation/complete/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Donation marked as completed 🎉");
    fetchPending(); // refresh list

  } catch (err) {
    console.log(err.message);
    alert("Failed to mark completed");
  }
};


  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };


  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">FoodConnect</h2>

        <ul>
          <li onClick={() => navigate("/")}>
            <FaHome /> Home
          </li>

          {role === "donor" && (
            <>
              <li onClick={() => navigate("/my-donations")}>
                📋 My Donations
              </li>
            </>
          )}

          {role === "ngo" && (
            <>
              <li onClick={() => navigate("/all-donations")}>
                <FaHandsHelping /> View Donations
              </li>
              <li onClick={() => navigate("/accepted-donations")}>
                🤝 Accepted Donations
              </li>
            </>
          )}

          <li className="logout" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-main">
        <div className="topbar">
          <h3>Welcome back 👋</h3>
          <div className="user-info">
            <FaUserCircle />
            <span>{user?.name}</span>
          </div>
        </div>

        <div className="content">
          <div className="card">
            <h4>Profile Information</h4>
            <p>
              <strong>Name:</strong> {user?.name}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Role:</strong> {role}
            </p>
          </div>

          {role === "donor" && (
            <div className="card-highlight">
              <h4>Total Contribution</h4>
              <h2>{user?.totalQuantityDonated || 0} kgs</h2>
              <p>Food donated so far</p>
            </div>
          )}

          {role === "ngo" && (
            <div className="card-highlight">
              <h4>Community Service</h4>
              <h2>Active NGO Partner</h2>
              <p>Helping reduce hunger</p>
            </div>
          )}
        </div>
        <div className="pending-donation">
  <h2>Pending Donations to Pickup</h2>

  {pending.length === 0 ? (
    <p>No pending donations</p>
  ) : (
    pending.map((item) => (
      <div key={item._id} className="pending-card">

        <h4>{item.foodName}</h4>
        <p><strong>Quantity:</strong> {item.quantity}</p>

        <p>
          <strong>Accepted On:</strong>{" "}
          {new Date(item.acceptedAt).toLocaleString()}
        </p>

        {role === "donor" && (
          <>
            <p>
              <strong>Accepted By:</strong> {item.acceptedBy?.name}
            </p>
            <p>
              <strong>Contact:</strong> {item.acceptedBy?.phone}
            </p>
            <p>
              <strong>Accepted At:</strong>{item.acceptedAt}
            </p>
            
          </>
        )}

        {role === "ngo" && (
          <>
            <p>
              <strong>Donor:</strong> {item.donor?.name}
            </p>
            <p>
              <strong>Contact:</strong> {item.donor?.phone}
            </p>
            <button className="complete-btn" onClick={() => handleComplete(item._id)}>
              Mark as Completed
            </button>
          </>
        )}

      </div>
    ))
  )}
</div>

      </div>
      
    </div>
  );
}

export default ProfileDashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import './adminDashboard.css'
import useToast from "../components/useToast.js";

function Admindashboard() {
  const [pending, setPending] = useState([]);
  const [active, setActive] = useState([]);
  const [donors, setDonors] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  console.log(localStorage.getItem("token"))
  const token = localStorage.getItem("token");
  const {showToast} = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
  if (location.state?.type === "login") {
    showToast({
      icon: "success",
      title: "Welcome Admin"
    });

    window.history.replaceState({}, document.title);
  }
}, [location.state]);

const fetchData = async () => {
  try {
    const p = await axios.get(
      "http://localhost:3001/admin/pending-ngos",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const a = await axios.get(
      "http://localhost:3001/admin/approved-ngos",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const d = await axios.get(
      "http://localhost:3001/admin/donors",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setPending(p.data);
    setActive(a.data);
    setDonors(d.data);

  } catch (err) {
    showToast({
      icon: "error",
      title: "Failed to load admin data"
    });
  }
};

  const approve = async (id) => {
  const confirm = window.confirm("Approve this NGO?");
  if (!confirm) return;

  try {
    await axios.put(
      `http://localhost:3001/admin/approve/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    showToast({
      icon: "success",
      title: "NGO Approved Successfully"
    });

    fetchData();

  } catch (err) {
    showToast({
      icon: "error",
      title: err.response?.data?.message || "Approval failed"
    });
  }
};

 const reject = async (id) => {
  const confirm = window.confirm("Reject this NGO?");
  if (!confirm) return;

  try {
    await axios.delete(
      `http://localhost:3001/admin/reject/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    showToast({
      icon: "success",
      title: "NGO Rejected "
    });

    fetchData();

  } catch (err) {
    showToast({
      icon: "error",
      title: err.response?.data?.message || "Rejection failed"
    });
  }
};

 const logout = () => {
  localStorage.clear();
  showToast({
    icon: "success",
    title: "Logged out successfully "
  });

  navigate("/admin-login");
};

 return (
  <div className="admin-dashboard">
    <div className="dashboard-header">
      <h2>Admin Dashboard</h2>
      {/* <button className="logout-btn" onClick={logout}>
        Logout
      </button> */}
    </div>

    <div className="section">
  <h3>Pending NGOs</h3>

  <div className="cards-container">
    {pending.map((ngo) => (
      <div key={ngo._id} className="card">
        <p>{ngo.document}</p>
        <p>{ngo.name}</p>
        <p>{ngo.phone}</p>
        <p>{ngo.email}</p>
        <p>{ngo.registrationNumber}</p>
        <button
          className="approve-btn"
          onClick={() => approve(ngo._id)}
        >
          Approve
        </button>
        <button
          className="reject-btn"
          onClick={() => reject(ngo._id)}
        >
          Reject
        </button>
      </div>
    ))}
  </div>
</div>

    <div className="section">
  <h3>Active NGOs</h3>

  <div className="cards-container">
    {active.map((ngo) => (
      <div key={ngo._id} className="card">
        <p>{ngo.name}</p>
        <p>{ngo.phone}</p>
        <p>{ngo.email}</p>
      </div>
    ))}
  </div>
</div>

   <div className="section">
  <h3>Donors</h3>

  <div className="cards-container">
    {donors.map((donor) => (
      <div key={donor._id} className="card">
        <p>{donor.name}</p>
        <p>{donor.phone}</p>
      </div>
    ))}
  </div>
</div>
</div>
);
}

export default Admindashboard;

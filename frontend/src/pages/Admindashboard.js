import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './adminDashboard.css'

function Admindashboard() {
  const [pending, setPending] = useState([]);
  const [active, setActive] = useState([]);
  const [donors, setDonors] = useState([]);
  const navigate = useNavigate();
  console.log(localStorage.getItem("token"))
  const token = localStorage.getItem("token");
  

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    console.log(localStorage.getItem(token))
    const p = await axios.get(
  "http://localhost:3001/admin/pending-ngos",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

const a = await axios.get(
  "http://localhost:3001/admin/approved-ngos",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

const d = await axios.get(
  "http://localhost:3001/admin/donors",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    setPending(p.data);
    setActive(a.data);
    setDonors(d.data);
  };

  const approve = async (id) => {
    if (!window.confirm("Approve this NGO?")) return;
    try{
      console.log("Accept")
      console.log(token)
      await axios.put(`http://localhost:3001/admin/approve/${id}`,{},{
      headers: {
        Authorization: `Bearer ${token}`
    }});
    fetchData();
    }catch(err){
      console.log(err.message);
      alert(err.message)
    }
  };

  const reject = async (id) => {
    if (!window.confirm("Reject this NGO?")) return;
    try{
      console.log("reject")
      console.log(token)
      await axios.delete(
      `http://localhost:3001/admin/reject/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    fetchData();
    }catch(err){
      console.log(err.message);
      alert(err.response?.data.err.message)
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

 return (
  <div className="admin-dashboard">
    <div className="dashboard-header">
      <h2>Admin Dashboard</h2>
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>

    <div className="section">
      <h3>Pending NGOs</h3>
      {pending.map((ngo) => (
        <div key={ngo._id} className="card">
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

    <div className="section">
      <h3>Active NGOs</h3>
      {active.map((ngo) => (
        <div key={ngo._id} className="card">
          <p>{ngo.name}</p>
          <p>{ngo.phone}</p>
          <p>{ngo.email}</p>
        </div>
      ))}
    </div>

    <div className="section">
      <h3>Donors</h3>
      {donors.map((donor) => (
        <div key={donor._id} className="card">
          <p>{donor.name}</p>
          <p>{donor.phone}</p>
        </div>
      ))}
    </div>
  </div>
);

}

export default Admindashboard;

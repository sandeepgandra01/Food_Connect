import React, { useState } from "react";
import axios from "axios";
import "./addDonation.css";
import { Navigate, useNavigate } from "react-router-dom";
// import useToast from "../components/useToast.js";

function AddDonation() {
  const navigate = useNavigate();
  const formatDateTimeLocal = (date) => {
  const pad = (n) => n.toString().padStart(2, "0");

  return (
    date.getFullYear() +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    "T" +
    pad(date.getHours()) +
    ":" +
    pad(date.getMinutes())
  );
};
 const now = new Date();
const eightHoursAgo = new Date(now.getTime() - 8 * 60 * 60 * 1000);
const maxTime = formatDateTimeLocal(now);
const minTime = formatDateTimeLocal(eightHoursAgo);

  const [form, setForm] = useState({
    foodName: "",
    quantity: "",
    description: "",
    cookedTime: "",
    address: ""
  });

  
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      console.log(token)
      // const {showToast} = useToast();
      const data = new FormData();
      data.append("foodName", form.foodName);
      data.append("quantity", form.quantity);
      data.append("description", form.description);
      data.append("cookedTime", form.cookedTime);
      data.append("address", form.address);
      data.append("image", image); 
      console.log(data)
      await axios.post(
        "http://localhost:3001/donation/add",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setForm({
        foodName: "",
        quantity: "",
        description: "",
        cookedTime: "",
        address: ""
      });
      setImage(null);
      // useNavigate("/profile")
      navigate('/profile')
    } catch (err) {
      alert("Failed to add donation");
      
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="donation-container">
      <div className="donation-box">
        <h2>Add Food Donation</h2>

        <form onSubmit={handleSubmit}>

          <input name="foodName" value={form.foodName} onChange={handleChange} placeholder="Food Name" required />

          <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity (plates/kg)" required />

          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

          <input name="cookedTime" type="datetime-local" value={form.cookedTime} onChange={handleChange} placeholder="please ensure the food is prepared within 8 hours"
          max={maxTime} min={minTime}required/>

          <input name="address" value={form.address} onChange={handleChange} placeholder="Pickup Address" required />

          <input type="file" accept="image/*" onChange={handleImage} required/>

          <button type="submit">Submit Donation</button>
        </form>
      </div>
    </div>
  );
}

export default AddDonation;

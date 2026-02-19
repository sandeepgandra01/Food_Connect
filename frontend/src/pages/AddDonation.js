import React, { useState } from "react";
import axios from "axios";
import "./addDonation.css";
import { Navigate, useNavigate } from "react-router-dom";

function AddDonation() {
  const navigate = useNavigate();
  const now = new Date();
  const maxTime = now.toISOString().slice(0, 16);
  const eightHoursAgo = new Date(now.getTime() - 8 * 60 * 60 * 1000);
  const minTime = eightHoursAgo.toISOString().slice(0, 16);

  const [form, setForm] = useState({
    foodName: "",
    quantity: "",
    description: "",
    cookedTime: "",
    address: ""
  });

  // ⭐ NEW STATE FOR IMAGE
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ⭐ IMAGE CHANGE
  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      console.log(token)
      // ⭐ CREATE FORMDATA
      const data = new FormData();
      data.append("foodName", form.foodName);
      data.append("quantity", form.quantity);
      data.append("description", form.description);
      data.append("cookedTime", form.cookedTime);
      data.append("address", form.address);
      data.append("image", image); // VERY IMPORTANT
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

      alert("Donation Added Successfully ❤️");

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

          <input name="cookedTime" type="datetime-local" value={form.cookedTime} onChange={handleChange} 
          min={minTime} max={maxTime}required/>

          <input name="address" value={form.address} onChange={handleChange} placeholder="Pickup Address" required />

          <input type="file" accept="image/*" onChange={handleImage} required/>

          <button type="submit">Submit Donation</button>
        </form>
      </div>
    </div>
  );
}

export default AddDonation;

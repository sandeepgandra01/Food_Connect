import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import useToast from "../components/useToast.js";

function NgoRegister() {

  const navigate = useNavigate();
  const { showToast } = useToast();
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    registrationNumber: "",
    password: "",
    confirmPassword: ""
  });
  const [document, setDocument] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e) {
  e.preventDefault();

  if (data.password !== data.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("address", data.address);
    formData.append("registrationNumber", data.registrationNumber);
    formData.append("password", data.password);
    formData.append("document", document);

    const response = await axios.post(
      "http://localhost:3001/ngo/register",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    localStorage.setItem("role", response.data.role);

    navigate("/profile", { state: { type: "register" } });

  } catch (err) {
    console.log(err);
    showToast({
    icon: "fail",
    title: err.response?.data?.message
  });
  }
}

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>NGO Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="NGO Name"
            value={data.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={data.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Contact Number"
            value={data.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={data.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="registrationNumber"
            placeholder="Registration Number"
            value={data.registrationNumber}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={handleChange}
            required minLength={8}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={handleChange}
            onKeyDown={(e) => {if (e.key === " ") {e.preventDefault();}}}
            required
          />

          <input type="file" accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setDocument(e.target.files[0])} 
          required/>

          <button type="submit">Register as NGO</button>

        </form>
          <p class="auth-switch">
      Already have an account?
      <a href="/ngo-login">Login</a>
    </p>
      </div>
    </div>
  );
}

export default NgoRegister;

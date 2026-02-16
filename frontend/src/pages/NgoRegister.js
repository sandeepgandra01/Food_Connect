import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function NgoRegister() {

  const navigate = useNavigate();

  const [data, setdata] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    confirmPassword: ""
  });

  async function handlesubmit(e) {
    e.preventDefault();

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/ngo/register", data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/");
      window.location.reload();

    } catch (err) {
      console.log(err);
      alert("Registration failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>NGO Registration</h2>

        <form onSubmit={handlesubmit}>

          <input
            type="text"
            placeholder="NGO Name"
            value={data.name}
            onChange={(e) => setdata({ ...data, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={data.email}
            onChange={(e) => setdata({ ...data, email: e.target.value })}
            required
          />

          <input
            type="tel"
            placeholder="Contact Number"
            value={data.phone}
            onChange={(e) => setdata({ ...data, phone: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={data.location}
            onChange={(e) => setdata({ ...data, location: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) => setdata({ ...data, password: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={(e) => setdata({ ...data, confirmPassword: e.target.value })}
            required
          />

          <button type="submit">Register as NGO</button>

        </form>
      </div>
    </div>
  );
}

export default NgoRegister;

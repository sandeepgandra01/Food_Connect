import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import useToast from "../components/useToast.js";

function NgoLogin() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [data, setdata] = useState({
    phone: "",
    password: ""
  });

  async function handlesubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/ngo/login", data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("role", response.data.role);

      navigate("/profile", { state: { type: "login" } });
      window.location.reload();

    } catch (err) {
      console.log(err.message);
      if (err.response) {
    showToast({
      icon: "error",
      title: err.response.data.message
    });
  } else {
    showToast({
      icon: "error",
      title: "Server not reachable"
    });
  }
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>NGO Login</h2>

        <form onSubmit={handlesubmit}>

          <input
            value={data.phone}
            onChange={(e) => setdata({ ...data, phone: e.target.value })}
            type="tel"
            placeholder="Phone Number"
            required
          />

          <input
            value={data.password}
            onChange={(e) => setdata({ ...data, password: e.target.value })}
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">Login as NGO</button>

        </form>

        <p className="auth-switch">
          Don't have an account?  
          <Link to="/ngo-register"> Register as NGO</Link>
        </p>

      </div>
    </div>
  );
}

export default NgoLogin;
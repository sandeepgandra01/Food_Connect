import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adminLogin.css";
import useToast from "../components/useToast.js";

function Adminlogin() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/admin/login",
        { mobile, password }
      );

      localStorage.setItem("token", res.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "sandeep",
          role: "admin",
        })
      );

      navigate("/admin-dashboard", {
      state: { type: "login" }
    });

      window.location.reload();

    } catch (err) {
      console.log(err);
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
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h2>Admin Login</h2>

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Adminlogin;

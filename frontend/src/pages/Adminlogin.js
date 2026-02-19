import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adminLogin.css";

function Adminlogin() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/admin/login",
        { mobile, password }
      );

      // Store token
      localStorage.setItem("token", res.data.token);

      // Store user object for Navbar role checking
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin",
          role: "admin",
        })
      );

      // Navigate to dashboard
      navigate("/admin-dashboard");

      // Reload to update navbar immediately
      window.location.reload();

    } catch (err) {
      console.log(err);
      alert("Login Failed");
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

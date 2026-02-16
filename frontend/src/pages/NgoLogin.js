import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function NgoLogin() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    phone: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/ngo/login",data);

      console.log(response.data);

      localStorage.setItem("token", response.data.token);
      navigate("/profile");

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>NGO Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="tel"
            placeholder="Phone Number"
            required
            onChange={(e) =>
              setData({ ...data, phone: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />

          <button type="submit">Login as NGO</button>
        </form>
      </div>
    </div>
  );
}

export default NgoLogin;

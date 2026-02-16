import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function NgoRegister() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    organizationName: "",
    email: "",
    phone: "",
    address: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3001/ngo/register",
        data
      );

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
        <h2>NGO Registration</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="NGO Name"
            required
            onChange={(e) =>
              setData({ ...data, organizationName: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />

          <input
            type="tel"
            placeholder="Contact Number"
            required
            onChange={(e) =>
              setData({ ...data, phone: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Location"
            required
            onChange={(e) =>
              setData({ ...data, address: e.target.value })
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

          <button type="submit">Register as NGO</button>
        </form>
      </div>
    </div>
  );
}

export default NgoRegister;

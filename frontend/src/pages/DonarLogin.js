import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import useToast from "../components/useToast.js";

function DonarLogin() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [data, setdata] = useState({
    phone: "",
    password: "",
    email: ""
  });

  async function handlesubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3001/donor/login",
        data
      );

      if (response.status === 401) {
        throw new Error("Incorrect email or password");
      }

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("role", response.data.role);

      navigate("/profile", { state: { type: "login" } });
      // window.location.reload();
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
        <h2>Donor Login</h2>

        <form onSubmit={handlesubmit}>
          <input
            value={data.phone}
            onChange={(e) =>
              setdata({ ...data, phone: e.target.value })
            }
            type="tel"
            placeholder="Phone Number"
            required
          />

          <input
            value={data.email}
            onChange={(e) =>
              setdata({ ...data, email: e.target.value })
            }
            type="email"
            placeholder="Email"
            required
          />

          <input
            value={data.password}
            onChange={(e) =>
              setdata({ ...data, password: e.target.value })
            }
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">Login as Donor</button>
        </form>

        {/* Register Link */}
        <p className="auth-switch">
          Don't have an account?{" "}
          <Link to="/donor-register">Register as Donor</Link>
        </p>
      </div>
    </div>
  );
}

export default DonarLogin;
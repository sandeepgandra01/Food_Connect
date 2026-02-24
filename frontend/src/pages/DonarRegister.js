import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import useToast from "../components/useToast.js";

function DonarRegister() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  async function handleSubmit(e) {
    e.preventDefault();

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/donor/register",data);
      console.log(response)
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("role",response.data.role)
      // alert("Registration Successful!");
      navigate("/profile", { state: { type: "register" } });
window.location.reload(); // important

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
        <h2>Donor Registration</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={data.name}
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={data.email}
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={data.phone}
            onChange={(e) =>
              setData({ ...data, phone: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
            onKeyDown={(e) => {if (e.key === " ") {e.preventDefault();}}}
            required minLength={8}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={(e) =>
              setData({ ...data, confirmPassword: e.target.value })
            }
            required
          />

          <button type="submit">Register as Donor</button>
        </form>
         <p class="auth-switch">
      Already have an account?
      <a href="/donor-login">Login</a>
    </p>
      </div>
    </div>
  );
}

export default DonarRegister;

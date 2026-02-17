import React, { useState } from "react";
import "./auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function DonarLogin() {
  const navigate = useNavigate();

  const [data, setdata] = useState({
    phone: "",
    password: "",
    email: ""
  });

  async function handlesubmit(e) {
    e.preventDefault();  

    try {
      const response = await axios.post("http://localhost:3001/donor/login", data);
      if(response.status===401){
        const err = new Error("Incorrect email or password")
        throw err
      }
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      console.log(response.data.user)
      localStorage.setItem("role",response.data.role)
      console.log(response.data.role)
      navigate("/profile");
window.location.reload(); // important
  
    } catch (err) {
      console.log(err.message);
      alert("Incorrect email or password")
      navigate('/donor-login')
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
      </div>
    </div>
  );
}

export default DonarLogin;

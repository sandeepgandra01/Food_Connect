import React from "react";
import "./auth.css";

function NgoRegister() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>NGO Registration</h2>

        <form>
          <input type="text" placeholder="NGO Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Contact Number" required />
          <input type="text" placeholder="Location" required />
          <input type="password" placeholder="Password" required />
          <input type="confirm password" placeholder="Confirm Password" required />
          <button type="submit">Register as NGO</button>
        </form>
      </div>
    </div>
  );
}

export default NgoRegister;

import React from "react";
import "./auth.css";

function NgoLogin() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>NGO Login</h2>

        <form>
          <input type="tel" placeholder="Phone Number" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login as NGO</button>
        </form>
      </div>
    </div>
  );
}

export default NgoLogin;

import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [user, setUser] = useState(null);

  const loginRef = useRef();
  const registerRef = useRef();

  // Get user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser && storedUser !== "undefined") {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setLoginOpen(false);
      }
      if (registerRef.current && !registerRef.current.contains(event.target)) {
        setRegisterOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <Link to="/" className="logo-link">Food Connect</Link>
      </div>

      <ul className="nav-links">

        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <li className="dropdown" ref={loginRef}>
              <button onClick={() => setLoginOpen(!loginOpen)} className="nav-btn">
                Login ▾
              </button>

              {loginOpen && (
                <ul className="dropdown-menu">
                  <li><Link to="/donor-login">Donor Login</Link></li>
                  <li><Link to="/ngo-login">NGO Login</Link></li>
                  <li><Link to="/admin-login">Admin Login</Link></li>
                </ul>
              )}
            </li>

            <li className="dropdown" ref={registerRef}>
              <button
                onClick={() => setRegisterOpen(!registerOpen)}
                className="nav-btn register-btn"
              >
                Register ▾
              </button>

              {registerOpen && (
                <ul className="dropdown-menu">
                  <li><Link to="/donor-register">Donor Register</Link></li>
                  <li><Link to="/ngo-register">NGO Register</Link></li>
                </ul>
              )}
            </li>
          </>
        )}

        {/* LOGGED IN USERS */}
        {user && (
          <>
            {/* DONOR ONLY */}
            {user.role === "donor" && (
              <li>
                <button
                  className="nav-btn"
                  onClick={() => navigate("/add-donation")}
                >
                  ➕ Add Donation
                </button>
              </li>
            )}

            {/* ADMIN ONLY */}
            {user.role === "admin" && (
              <li>
                <button
                  className="nav-btn"
                  onClick={() => navigate("/admin-dashboard")}
                >
                  🛠 Admin Dashboard
                </button>
              </li>
            )}

            {/* USER MENU */}
            <li className="dropdown">
              <button className="nav-btn">
                👤 {user.name} ▾
              </button>

              <ul className="dropdown-menu">
                <li>
                  <a onClick={() => navigate("/profile")}>Profile</a>
                </li>
                <li>
                  <a onClick={handleLogout}>Logout</a>
                </li>
              </ul>
            </li>
          </>
        )}

      </ul>
    </nav>
  );
}

export default Navbar;

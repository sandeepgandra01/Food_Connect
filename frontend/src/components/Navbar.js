import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const loginRef = useRef();
  const registerRef = useRef();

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

  return (
    <nav className="navbar">
      <div className="logo">
  <Link to="/" className="logo-link">Food Connect</Link>
</div>


      <ul className="nav-links">
        

        {/* Login Button */}
        <li className="dropdown" ref={loginRef}>
          <button onClick={() => setLoginOpen(!loginOpen)} className="nav-btn">
            Login ▾
          </button>

          {loginOpen && (
            <ul className="dropdown-menu">
              <li><Link to="/donor-login">Donor Login</Link></li>
              <li><Link to="/ngo-login">NGO Login</Link></li>
            </ul>
          )}
        </li>

        {/* Register Button */}
        <li className="dropdown" ref={registerRef}>
          <button onClick={() => setRegisterOpen(!registerOpen)} className="nav-btn register-btn">
            Register ▾
          </button>

          {registerOpen && (
            <ul className="dropdown-menu">
              <li><Link to="/donor-register">Donor Register</Link></li>
              <li><Link to="/ngo-register">NGO Register</Link></li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

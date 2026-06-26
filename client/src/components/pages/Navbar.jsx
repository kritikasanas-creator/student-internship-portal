import React from "react";
import { Link } from "react-router-dom";
import "../../styles/navbar.css";
import logo from "../../assets/logo1.png";

function Navbar() {
  return (
    <nav className="main-navbar">
      <div className="nav-container">

        <div className="nav-logo">
          <img src={logo} alt="InternPortal Logo" />
          <span>InternPortal</span>
        </div>

        <ul className="nav-menu">
          <li>
            <Link to="/">Home</Link>
          </li>

          

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* ONE BUTTON FOR BOTH */}
        <Link to="/login" className="login-btn">
          Login / Signup
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
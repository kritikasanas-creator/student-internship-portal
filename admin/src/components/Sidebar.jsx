import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo1.png";
import "../styles/sidebar.css";

function Sidebar() {
  const [showPopup, setShowPopup] = useState(false);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "http://localhost:5173/"; // Redirect to client homepage
  };

  return (
    <>
      <div className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <img src={logo} alt="InternPortal Logo" />
          <span>InternPortal</span>
        </div>

        {/* Dashboard */}
        <NavLink to="/admin" end className="nav-item">
          Dashboard
        </NavLink>

        <p className="menu-title">Management</p>
        <NavLink to="/admin/students" className="nav-item">
          Manage Students
        </NavLink>
        <NavLink to="/admin/companies" className="nav-item">
          Manage Companies
        </NavLink>
        <NavLink to="/admin/internships" className="nav-item">
          Manage Internship Posts
        </NavLink>
        <NavLink to="/admin/applications" className="nav-item">
          Monitor Applications
        </NavLink>

        <p className="menu-title">Communication</p>
        <NavLink to="/admin/messages" className="nav-item">
          Messages / Queries
        </NavLink>

        {/* Logout Button */}
        <button className="logout-btn" onClick={() => setShowPopup(true)}>
          Logout
        </button>
      </div>

      {/* Logout Confirmation Popup */}
      {showPopup && (
        <div className="logout-popup">
          <div className="popup-box">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>
            <div className="popup-buttons">
              <button className="cancel-btn" onClick={() => setShowPopup(false)}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
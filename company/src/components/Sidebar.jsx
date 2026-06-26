import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo1.png";
import "../styles/sidebar.css";

function Sidebar() {
  const [showPopup, setShowPopup] = useState(false);

  const handleLogout = async () => {
  try {
    await fetch("http://localhost:5000/api/company/logout", {
      method: "POST",
      credentials: "include",
    });
  } catch (err) {
    console.error(err);
  }

  localStorage.removeItem("token");
  localStorage.removeItem("company");

  // 🔥 Redirect to CLIENT frontend
  window.location.href = "http://localhost:5173/";
};

  return (
    <>
      <div className="sidebar">

        {/* Logo */}
        <div className="sidebar-logo">
          <img src={logo} alt="logo" />
          <h4>InternPortal</h4>
        </div>

        {/* Navigation */}
        <div className="sidebar-menu">
          <NavLink to="/dashboard" end className="nav-item">
            Dashboard
          </NavLink>

          <p className="menu-title">Company</p>

          <NavLink to="/dashboard/company-profile" className="nav-item">
            Company Profile
          </NavLink>

          <NavLink to="/dashboard/post-internship" className="nav-item">
            Post Internship
          </NavLink>

          <NavLink to="/dashboard/manage-internships" className="nav-item">
            Manage Internships
          </NavLink>

          <NavLink to="/dashboard/applicants" className="nav-item">
            Applicants
          </NavLink>

          <NavLink to="/dashboard/selected-candidates" className="nav-item">
            Selected Candidates
          </NavLink>

          <NavLink to="/dashboard/offer-letters" className="nav-item">
            Offer Letters
          </NavLink>
        </div>

        {/* Logout */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => setShowPopup(true)}>
            Logout
          </button>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="logout-popup">
          <div className="popup-box">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>

            <div className="popup-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowPopup(false)}
              >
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
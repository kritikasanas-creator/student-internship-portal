import React, { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "http://localhost:5173/";
  };

  return (
    <div className="navbar">
      {/* Title */}
      <div className="nav-title">Admin Dashboard</div>

      {/* Right Section */}
      <div className="nav-right">
        {/* Admin Profile */}
        <div
          className="admin-profile"
          onClick={() => setShowProfile(!showProfile)}
        >
          {/* Letter Avatar instead of image */}
          <div className="admin-avatar">A</div>

          <div>
            <p className="admin-name">Admin</p>
            <span className="admin-role">Administrator</span>
          </div>

          {showProfile && (
            <div className="profile-dropdown">
              <p><strong>Name:</strong> Admin</p>
              <p><strong>Email:</strong> admin@internportal.com</p>
              <p><strong>Role:</strong> Administrator</p>

              <button
                className="logout-btn"
                onClick={() => setShowLogoutPopup(true)}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Logout Confirmation Popup */}
      {showLogoutPopup && (
        <div className="logout-popup">
          <div className="popup-box">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>
            <div className="popup-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowLogoutPopup(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
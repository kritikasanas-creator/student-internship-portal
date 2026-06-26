import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/student.css";


function StudentSidebar() {
  const [showPopup, setShowPopup] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");
    window.location.href = "/";
  };

  return (
    <>
      <div className="student-sidebar">
        

        <ul>
          <li><Link to="/student/dashboard">Dashboard</Link></li>
          <li><Link to="/student/profile">Update Profile</Link></li>
          <li><Link to="/student/search">Search Internships</Link></li>
          <li><Link to="/student/status">Application Status</Link></li>
          <li><Link to="/student/offers">Offer Letters</Link></li>
          <li>
            <button className="logout-btn" onClick={() => setShowPopup(true)}>
              Logout
            </button>
          </li>
        </ul>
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

export default StudentSidebar;
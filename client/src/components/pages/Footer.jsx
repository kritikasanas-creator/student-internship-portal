import React from "react";
import { Link } from "react-router-dom";
import "../../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">InternPortal</h2>
          <p>
            Connecting students with companies to explore internship
            opportunities and gain real world experience.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/internships">Internships</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: internship@internportal.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Ahmedabad, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} InternPortal. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
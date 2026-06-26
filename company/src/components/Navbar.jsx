import React, { useState } from "react";
import "../styles/navbar.css";
import { Search } from "lucide-react";

function Navbar() {

  const [showProfile, setShowProfile] = useState(false);

  const companyName = localStorage.getItem("companyName") || "Company";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("companyId");
    localStorage.removeItem("companyName");
    localStorage.removeItem("role");

    window.location.href = "http://localhost:5174/";
  };

  return (
    <div className="navbar">

      {/* Title */}
      <div className="nav-title">
        Company Dashboard
      </div>

      

     

      </div>

    
  );
}

export default Navbar;
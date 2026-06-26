import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/layout.css";

function CompanyLayout() {
  return (
    <div className="company-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="page-content">
          <Outlet /> {/* All pages will render here */}
        </div>
      </div>
    </div>
  );
}

export default CompanyLayout;
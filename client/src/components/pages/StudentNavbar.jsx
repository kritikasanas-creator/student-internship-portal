import React, { useState, useEffect } from "react";
import "../../styles/student.css";
import logo from "../../assets/logo1.png";

function StudentNavbar() {
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    // Get student info from localStorage
    const studentData = localStorage.getItem("student");
    if (studentData) {
      const student = JSON.parse(studentData);
      setStudentName(student.name || "");
    }
  }, []);

  return (
    <nav className="student-navbar">
      <div className="student-nav-container">

        <div className="student-logo">
          <img src={logo} alt="logo" />
          <span>InternPortal</span>
        </div>

        <div className="student-nav-right">
          <span>Welcome, {studentName || "Student"}</span>
        </div>

      </div>
    </nav>
  );
}

export default StudentNavbar;
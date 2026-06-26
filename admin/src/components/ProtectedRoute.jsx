import React from "react";

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("adminToken");

  if (!token) {
    // redirect to main frontend login
    window.location.href = "http://localhost:5173/auth";
    return null;
  }

  return children;
}

export default ProtectedRoute;
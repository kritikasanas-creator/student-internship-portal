import React, { useState } from "react";
import "../../styles/auth.css";
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";

const ADMIN_EMAIL = "admin@internportal.com";
const ADMIN_PASSWORD = "admin132";

// ✅ KEEP YOUR MULTIPLE FRONTENDS
const DASHBOARD_URLS = {
  student: "http://localhost:5173/student/dashboard",
  company: "http://localhost:5174/dashboard",
  admin: "http://localhost:5175/admin",
};

const API_URLS = {
  student: "http://localhost:5000/api/student/login",
  company: "http://localhost:5000/api/company/login",
};

function Login() {
  const [role, setRole] = useState("student");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const redirectUser = (role) => {
    // ✅ small delay ensures cookie is saved
    setTimeout(() => {
      window.location.href = DASHBOARD_URLS[role];
    }, 500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ================= ADMIN =================
    if (role === "admin") {
      if (
        formData.email === ADMIN_EMAIL &&
        formData.password === ADMIN_PASSWORD
      ) {
        localStorage.setItem("role", "admin");
        alert("Admin Login Successful");
        redirectUser("admin");
      } else {
        alert("Invalid Admin Credentials");
      }
      return;
    }

    // ================= STUDENT / COMPANY =================
    try {
      const res = await fetch(API_URLS[role], {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include", // ✅ MUST
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // ✅ store role
      localStorage.setItem("role", role);

      // ✅ store user (optional)
      localStorage.setItem(role, JSON.stringify(data.user));

      alert("Login Successful");

      redirectUser(role);

    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-wrapper">
        <div className="auth-card">

          <div className="auth-left">
            <h2>Sign In</h2>
            <a href="/signup" className="toggle-btn">
              Create Account
            </a>
          </div>

          <div className="auth-right">

            <div className="role-tabs">
              {["student", "company", "admin"].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={role === r ? "active" : ""}
                  onClick={() => setRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button type="submit" className="auth-submit">
                Login as {role}
              </button>

            </form>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;
import React, { useState } from "react";
import "../../styles/auth.css";
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";

function Signup() {
  const [role, setRole] = useState("student");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    course: "",
    skills: "",
    companyName: "",
    website: "",
    location: "",
    description: "",
  });

  // ✅ NEW: photo/logo state
  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    let url = "";
    let bodyData = {};

    if (role === "student") {
      url = "http://localhost:5000/api/student/register";
      bodyData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        course: formData.course,
        skills: formData.skills,
      };
    }

    if (role === "company") {
      url = "http://localhost:5000/api/company/register";
      bodyData = {
        companyName: formData.companyName,
        email: formData.email,
        password: formData.password,
        website: formData.website,
        location: formData.location,
        description: formData.description,
      };
    }

    try {
      let res;

      // ✅ Students and companies with photo/logo use FormData
      if ((role === "student" && photo) || role === "company") {
        const form = new FormData();

        Object.keys(bodyData).forEach((key) => {
          form.append(key, bodyData[key]);
        });

        if (photo) {
          form.append(role === "student" ? "photo" : "logo", photo);
        }

        res = await fetch(url, {
          method: "POST",
          body: form, // ❌ Do NOT set Content-Type, browser handles it
        });
      } else {
        // ✅ Students without photo → JSON
        res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bodyData),
        });
      }

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Signup failed");
        return;
      }

      alert("Account created successfully");
      window.location.href = "/login";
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
            <h2>Create Account</h2>
            <a href="/login" className="toggle-btn">
              Sign In
            </a>
          </div>

          <div className="auth-right">
            {/* ROLE SWITCH */}
            <div className="role-tabs">
              {["student", "company"].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={role === r ? "active" : ""}
                  onClick={() => {
                    setRole(r);
                    setPhoto(null); // reset photo when switching
                  }}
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
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              {/* STUDENT FIELDS */}
              {role === "student" && (
                <>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="skills"
                    placeholder="Skills"
                    value={formData.skills}
                    onChange={handleChange}
                  />

                  {/* PROFILE PHOTO */}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                  {photo && (
                    <img
                      src={URL.createObjectURL(photo)}
                      alt="preview"
                      style={{ width: "80px", marginTop: "10px" }}
                    />
                  )}
                </>
              )}

              {/* COMPANY FIELDS */}
              {role === "company" && (
                <>
                  <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    name="website"
                    placeholder="Website"
                    value={formData.website}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                  <textarea
                    name="description"
                    placeholder="Company Description"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                  {photo && (
                    <img
                      src={URL.createObjectURL(photo)}
                      alt="preview"
                      style={{ width: "80px", marginTop: "10px" }}
                    />
                  )}
                </>
              )}

              <button type="submit" className="auth-submit">
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Signup;
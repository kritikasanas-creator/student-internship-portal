import React, { useState } from "react";
import "../styles/company.css";

function PostInternship() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    duration: "",
    stipend: "",
    category: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/internships", { // ✅ correct URL
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const text = await res.text(); // handle HTML or non-JSON error
        console.error("Server error:", text);
        alert("Failed to post internship. Please try again.");
        return;
      }

      const data = await res.json();
      alert(data.message || "Internship posted successfully");

      // Reset form
      setFormData({
        title: "",
        location: "",
        duration: "",
        stipend: "",
        category: "",
        description: "",
      });

    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Server not responding. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-wrapper">
      <div className="company-card">
        <h2 className="page-title">Post Internship</h2>

        <form className="form-container" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Internship Title</label>
            <input
              type="text"
              name="title"
              placeholder="Frontend Developer"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="City"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Duration</label>
            <input
              type="text"
              name="duration"
              placeholder="3 Months"
              value={formData.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Stipend</label>
            <input
              type="text"
              name="stipend"
              placeholder="₹10000 / month"
              value={formData.stipend}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option>Web Development</option>
              <option>Data Science</option>
              <option>AI / ML</option>
              <option>Marketing</option>
              <option>Business</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="5"
              placeholder="Describe internship responsibilities..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary submit-btn"
            disabled={loading}
          >
            {loading ? "Posting..." : "Post Internship"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default PostInternship;
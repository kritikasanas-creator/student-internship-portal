import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "../../styles/internships.css";
import Footer from "./Footer";

function Internships() {

  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState("");

  // FETCH INTERNSHIPS FROM BACKEND
  useEffect(() => {

    fetch("http://localhost:5000/api/internships")
      .then((res) => res.json())
      .then((data) => {
        setInternships(data);
      })
      .catch((err) => {
        console.error("Error loading internships:", err);
      });

  }, []);

  // APPLY INTERNSHIP
  const applyInternship = async (internshipId) => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as student first");
      return;
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/applications/apply",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token
          },
          body: JSON.stringify({
            internshipId
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Application submitted successfully");

    } catch (err) {

      console.error(err);
      alert("Server error");

    }
  };

  // FILTER SYSTEM
  const filteredInternships = internships.filter((item) => {

    return (
      (search === "" ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.companyName?.toLowerCase().includes(search.toLowerCase())) &&

      (location === "" || item.location === location) &&
      (duration === "" || item.duration === duration) &&
      (category === "" || item.category === category)
    );

  });

  return (
    <div className="internships-page">

      <Navbar />

      {/* HERO */}
      <section className="internship-hero">

        <h1>Find Your Perfect Internship</h1>
        <p>Explore internship opportunities from top companies.</p>

        <input
          type="text"
          placeholder="Search role or company..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </section>

      {/* FILTERS */}
      <section className="filter-bar">

        <select onChange={(e) => setLocation(e.target.value)}>
          <option value="">Location</option>
          <option>Mumbai</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
          <option>Pune</option>
        </select>

        <select onChange={(e) => setDuration(e.target.value)}>
          <option value="">Duration</option>
          <option>1 Month</option>
          <option>2 Months</option>
          <option>3 Months</option>
          <option>6 Months</option>
        </select>

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">Category</option>
          <option>Web Development</option>
          <option>Data Science</option>
          <option>AI / ML</option>
          <option>Marketing</option>
        </select>

      </section>

      {/* INTERNSHIP LIST */}
      <section className="internship-list">

        {filteredInternships.length === 0 ? (
          <p>No internships found.</p>
        ) : (

          filteredInternships.map((intern) => (

            <div className="internship-card" key={intern._id}>

              <div>

                <h3>{intern.title}</h3>

                <p className="company">
                  {intern.companyName || "Company"}
                </p>

                <div className="details">

                  <span>📍 {intern.location}</span>

                  <span>💰 {intern.stipend}</span>

                  <span>⏳ {intern.duration}</span>

                </div>

                <p className="posted">
                  Category: {intern.category}
                </p>

              </div>

              <button
                className="apply-btn"
                onClick={() => applyInternship(intern._id)}
              >
                Apply
              </button>

            </div>

          ))

        )}

      </section>

      <Footer />

    </div>
  );
}

export default Internships;
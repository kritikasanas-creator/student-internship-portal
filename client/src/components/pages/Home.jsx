import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/home.css";

import tcsLogo from "../../assets/tcs.png";
import infosysLogo from "../../assets/infosys.png";
import wiproLogo from "../../assets/wipro.png";
import accentureLogo from "../../assets/accenture.png";

import webIcon from "../../assets/web.png";
import dataIcon from "../../assets/data.png";
import aiIcon from "../../assets/ai.png";
import businessIcon from "../../assets/business.png";
import engineeringIcon from "../../assets/engineering.png";
import healthcareIcon from "../../assets/healthcare.png";
import itIcon from "../../assets/it.png";
import legalIcon from "../../assets/legal.png";

import Navbar from "./Navbar";
import Footer from "./Footer";

function Home() {

  const [internships, setInternships] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/internships")
      .then((res) => res.json())
      .then((data) => {
        setInternships(data);
      })
      .catch((err) => {
        console.error("Error fetching internships:", err);
      });

  }, []);

  const companies = [
    { id: "1", name: "TCS", logo: tcsLogo },
    { id: "2", name: "Infosys", logo: infosysLogo },
    { id: "3", name: "Wipro", logo: wiproLogo },
    { id: "4", name: "Accenture", logo: accentureLogo },
  ];

  const categories = [
    { name: "Web Development", icon: webIcon },
    { name: "Data Science", icon: dataIcon },
    { name: "AI / ML", icon: aiIcon },
    { name: "Business", icon: businessIcon },
    { name: "Engineering", icon: engineeringIcon },
    { name: "Health Care", icon: healthcareIcon },
    { name: "IT Support", icon: itIcon },
    { name: "Legal", icon: legalIcon },
  ];

  return (
    <div>

      <Navbar />

      {/* HERO */}
      <section className="hero d-flex align-items-center text-white text-center">
        <div className="container">
          <h6 className="mb-3">Find Internships & Career Opportunities</h6>
          <h1 className="display-4 fw-bold mb-4">
            Get Your Dream Internship
          </h1>
          <p className="mt-4">
            Trending: Web Development, Data Science, AI, Marketing
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-5 text-center">

        <h2 className="fw-bold mb-3">Choose Internship Category</h2>
        <p className="text-muted mb-5">
          Discover opportunities by domain
        </p>

        <div className="row">

          {categories.map((cat, i) => (
            <div className="col-6 col-md-3 mb-4" key={i}>
              <div className="category-card p-4 shadow-sm">

                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="category-icon mb-3"
                />

                <h5 className="fw-bold">{cat.name}</h5>
                <p className="text-muted">Open Positions</p>

              </div>
            </div>
          ))}

        </div>

      </section>

      {/* LATEST INTERNSHIPS */}
      <section className="container py-5 text-center">

        <h2 className="fw-bold mb-4">Latest Internships</h2>

        <div className="row">

          {internships.slice(0, 6).map((internship) => (

            <div className="col-md-4 mb-4" key={internship._id}>

              <div className="card shadow-sm p-3">

                <h5 className="fw-bold">
                  {internship.title}
                </h5>

                <p className="text-muted">
                  {internship.location}
                </p>

                <p>
                  Duration: {internship.duration}
                </p>

                <Link to="/login">
                  <button className="btn btn-dark">
                    Apply Now
                  </button>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* TOP COMPANIES */}
      <section className="container py-5 text-center">

        <h2 className="fw-bold mb-4">
          Top Recruiting Companies
        </h2>

        <div className="row justify-content-center g-4">

          {companies.map((company) => (

            <div
              className="col-6 col-md-3 mb-4 text-center"
              key={company.id}
            >

              <div className="company-card p-4 shadow-sm rounded">

                <img
                  src={company.logo}
                  alt={company.name}
                  className="company-logo mb-3"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "contain",
                  }}
                />

                <h5 className="fw-bold">
                  {company.name}
                </h5>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="container py-5">

        <div className="row g-4">

          <div className="col-md-6">

            <div className="cta red text-center">

              <h4>Looking For Internship?</h4>
              <p>Apply to top companies through portal</p>

              <Link to="/signup">
                <button className="btn-black">
                  Apply Now
                </button>
              </Link>

            </div>

          </div>

          <div className="col-md-6">

            <div className="cta dark text-center">

              <h4>Are You Recruiter?</h4>
              <p>Post internship opportunities</p>

              <Link to="/login">
                <button className="btn btn-light">
                  Post Internship
                </button>
              </Link>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Home;
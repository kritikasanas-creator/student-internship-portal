import React from "react";
import "../../styles/about.css";
import "./Navbar"

import aboutHero from "../../assets/about1.png";
import missionImg from "../../assets/about2.png";
import impactImg from "../../assets/about3.png";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  return (
    <div className="about-page">
      <Navbar />

      {/* HERO SECTION */}
      <section className="about-hero-section">
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-lg-6">
              <h1>Empowering Students Through Real-World Experience</h1>
              <p>
                InternPortal is a career-driven internship platform designed to
                bridge the gap between academic education and industry
                expectations. We help students gain practical exposure while
                enabling companies to discover motivated early talent.
              </p>
            </div>

            <div className="col-lg-6">
              <img src={aboutHero} alt="about hero" className="about-img"/>
            </div>

          </div>
        </div>
      </section>

      {/* PROBLEM + SOLUTION */}
      <section className="about-section bg-light">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img src={missionImg} alt="mission" className="about-img"/>
            </div>

            <div className="col-lg-6">
              <h2>The Challenge We Address</h2>
              <p>
                Many students complete their degrees without gaining meaningful
                industry exposure. At the same time, companies struggle to find
                early-stage talent with practical skills.
              </p>

              <p>
                InternPortal solves this by creating a structured digital
                ecosystem where students can discover verified internships,
                apply seamlessly, and track their progress in one place.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <h2>Our Impact</h2>
              <p>
                Since our launch, we have supported thousands of students in
                securing internships across technology, finance, marketing,
                healthcare, and other industries.
              </p>

              <p>
                We focus on transparency, verified opportunities, and
                simplified hiring processes that benefit both students and
                organizations.
              </p>
            </div>

            <div className="col-lg-6">
              <img src={impactImg} alt="impact" className="about-img"/>
            </div>

          </div>
        </div>
      </section>

      {/* VALUE FOR USERS */}
      <section className="about-value-section">
        <div className="container text-center">
          <h2>Who We Serve</h2>

          <div className="row mt-5 g-4">

            <div className="col-md-6">
              <div className="value-box">
                <h4>For Students</h4>
                <ul>
                  <li>Access to verified internships</li>
                  <li>Easy profile creation and application tracking</li>
                  <li>Career guidance resources</li>
                  <li>Skill development support</li>
                </ul>
              </div>
            </div>

            <div className="col-md-6">
              <div className="value-box">
                <h4>For Companies</h4>
                <ul>
                  <li>Streamlined internship posting</li>
                  <li>Efficient candidate filtering</li>
                  <li>Access to emerging talent pool</li>
                  <li>Simplified communication workflow</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats-section text-center">
        <div className="container">
          <div className="row">

            <div className="col-md-3">
              <h3>1500+</h3>
              <p>Internships Listed</p>
            </div>

            <div className="col-md-3">
              <h3>400+</h3>
              <p>Partner Companies</p>
            </div>

            <div className="col-md-3">
              <h3>10,000+</h3>
              <p>Students Registered</p>
            </div>

            <div className="col-md-3">
              <h3>96%</h3>
              <p>Satisfaction Rate</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container text-center">
          <h2>Start Building Your Career Today</h2>
          <p>
            Join InternPortal and take the first step toward professional growth.
          </p>
          <button className="cta-btn">Explore Internships</button>
        </div>
      </section>
      <Footer />

    </div>
  );
}

export default About;
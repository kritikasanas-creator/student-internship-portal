import React, { useState } from "react";
import "../../styles/contactUs.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

function ContactUs() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to send message");
        setLoading(false);
        return;
      }

      alert("Your message has been sent successfully");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {

      console.error(err);
      alert("Server error");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="contact-page">

      <Navbar />

      <div className="contact-form-section">

        <h2>Contact Us</h2>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

      <Footer />

    </div>

  );

}

export default ContactUs;
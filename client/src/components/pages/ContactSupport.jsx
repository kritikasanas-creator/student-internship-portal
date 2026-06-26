import React from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/student.css";

function ContactSupport() {
  return (
    <div>

      <StudentNavbar />

      <div className="student-layout">

        <StudentSidebar />

        <div className="student-content">

          <h2>Contact Support</h2>

          <form className="support-form">

            <input type="text" placeholder="Subject" />

            <textarea placeholder="Write your message"></textarea>

            <button className="auth-submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ContactSupport;
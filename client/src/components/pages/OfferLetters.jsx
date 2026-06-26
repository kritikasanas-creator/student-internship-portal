import React, { useEffect, useState } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/student.css";
import "../../styles/offerLetters.css";

function OfferLetters() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/offer/student-offers", {
          credentials: "include"
        });
        const data = await res.json();
        setOffers(data || []);
      } catch (err) {
        console.error("Error fetching offers:", err);
      }
    };
    fetchOffers();
  }, []);

  const handleDownload = (fileUrl) => {
    if (!fileUrl) return alert("Offer letter not available");
    window.open(fileUrl, "_blank");
  };

  return (
    <div>
      <StudentNavbar />
      <div className="student-layout">
        <StudentSidebar />
        <div className="student-content">
          <h2>Offer Letters</h2>
          {offers.length === 0 ? (
            <p>No offer letters available yet.</p>
          ) : (
            <div className="offer-list">
              {offers.map((offer) => (
                <div className="offer-card" key={offer._id}>
                  <h3>{offer.companyName} Internship Offer</h3>
                  <p><strong>Role:</strong> {offer.internshipTitle}</p>
                  <button className="auth-submit" onClick={() => handleDownload(offer.offerLetter)}>
                    Download Offer Letter
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OfferLetters;
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/company.css";

function UploadOfferLetters() {
  const [candidates, setCandidates] = useState([]);
  const [selectedData, setSelectedData] = useState(null);
  const [loading, setLoading] = useState(false);

  // =========================
  // Fetch selected candidates
  // =========================
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/application/selected",
          { credentials: "include" }
        );
        const data = await res.json();
        setCandidates(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCandidates();
  }, []);

  // =========================
  // Handle candidate select & auto-generate offer
  // =========================
  const handleSelect = async (id) => {
    const candidate = candidates.find((c) => c._id === id);
    if (!candidate) return;

    setSelectedData(candidate);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/offer/generate", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId: id }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to generate offer letter");
        setLoading(false);
        return;
      }

      alert("Offer Letter Generated!");
      // Open PDF in new tab
      window.open(`http://localhost:5000/${data.file}`, "_blank");
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-wrapper">
      <div className="company-card">
        <h2 className="page-title">Generate Offer Letter</h2>

        {/* Candidate Select */}
        <div className="mb-4">
          <label className="form-label">Select Candidate</label>
          <select
            className="form-select"
            onChange={(e) => handleSelect(e.target.value)}
            defaultValue=""
          >
            <option value="">-- Select --</option>
            {candidates.map((c) => (
              <option key={c._id} value={c._id}>
                {c.studentId?.name} - {c.internshipId?.title}
              </option>
            ))}
          </select>
        </div>

        {/* Loading Indicator */}
        {loading && <p className="text-center mt-3">Generating Offer Letter...</p>}

        {/* Preview Offer Letter */}
        {selectedData && (
          <div className="offer-preview p-4 border rounded bg-light mt-3">
            <h4 className="text-center mb-4">Offer Letter Preview</h4>
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            <p>Dear <strong>{selectedData.studentId?.name}</strong>,</p>
            <p>
              We are pleased to offer you the position of{" "}
              <strong>{selectedData.internshipId?.title}</strong> at{" "}
              <strong>{selectedData.internshipId?.companyId?.companyName}</strong>.
            </p>
            <p>
              <strong>Location:</strong> {selectedData.internshipId?.location}<br />
              <strong>Stipend:</strong> {selectedData.internshipId?.stipend}
            </p>
            <p>
              We believe your skills and enthusiasm will be a valuable addition
              to our team. We look forward to working with you.
            </p>
            <p>Congratulations and welcome aboard!</p>
            <br />
            <p>
              Regards,<br />
              <strong>{selectedData.internshipId?.companyId?.companyName}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UploadOfferLetters;
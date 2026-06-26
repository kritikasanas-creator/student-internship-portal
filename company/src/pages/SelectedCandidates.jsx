import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/company.css";

function SelectedCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH SELECTED CANDIDATES
  // =========================
  useEffect(() => {
    const fetchSelectedCandidates = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/application/selected",
          { credentials: "include" }
        );

        const data = await res.json();

        if (!res.ok) {
          alert(data.message || "Failed to load candidates");
          return;
        }

        setCandidates(data);
      } catch (err) {
        console.error(err);
        alert("Server not responding");
      } finally {
        setLoading(false);
      }
    };

    fetchSelectedCandidates();
  }, []);

  // =========================
  // BADGE COLORS
  // =========================
  const getOfferBadge = (status) => {
    switch (status) {
      case "Sent":
        return "badge bg-success";
      case "Pending":
        return "badge bg-warning text-dark";
      default:
        return "badge bg-secondary";
    }
  };

  if (loading) return <p className="p-4">Loading selected candidates...</p>;

  return (
    <div className="company-wrapper">
      <div className="company-card">
        <h2 className="page-title">Selected Candidates</h2>

        {candidates.length === 0 ? (
          <div className="text-center py-5">
            <h5>No selected candidates</h5>
            <p className="text-muted">
              Candidates you select will appear here
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Internship</th>
                  <th>Selected On</th>
                  <th>Offer Status</th>
                  <th>Resume</th>
                  <th className="text-center">Offer</th>
                </tr>
              </thead>

              <tbody>
                {candidates.map((candidate, idx) => (
                  <tr key={candidate._id}>
                    <td>{idx + 1}</td>

                    <td>{candidate.studentId?.name || "N/A"}</td>

                    <td>{candidate.internshipId?.title || "N/A"}</td>

                    <td>
                      {candidate.updatedAt
                        ? new Date(candidate.updatedAt).toLocaleDateString()
                        : "-"}
                    </td>

                    {/* Offer Status */}
                    <td>
                      <span className={getOfferBadge(candidate.offerStatus)}>
                        {candidate.offerStatus}
                      </span>
                    </td>

                    {/* Resume */}
                    <td>
                      {candidate.studentId?.resume ? (
                        <>
                          <a
                            href={candidate.studentId.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary me-2"
                          >
                            View
                          </a>
                          <a
                            href={candidate.studentId.resume}
                            download
                            className="btn btn-sm btn-outline-success"
                          >
                            Download
                          </a>
                        </>
                      ) : (
                        <span className="text-muted">Not uploaded</span>
                      )}
                    </td>

                    {/* Offer PDF */}
                    <td className="text-center">
                      {candidate.offerFileUrl ? (
                        <a
                          href={`http://localhost:5000/${candidate.offerFileUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-success"
                        >
                          View Offer
                        </a>
                      ) : (
                        <span className="text-muted">Not Sent</span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default SelectedCandidates;
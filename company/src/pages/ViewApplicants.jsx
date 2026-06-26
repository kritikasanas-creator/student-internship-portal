import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/company.css";

function ViewApplicants() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // Fetch all applicants for company internships
  // =========================
  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/application/company", {
          credentials: "include",
        });

        if (!res.ok) {
          const errData = await res.json();
          alert(errData.message || "Failed to fetch applicants");
          return;
        }

        const data = await res.json();
        setApplicants(data);
      } catch (err) {
        console.error(err);
        alert("Server not responding");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  // =========================
  // Update applicant status
  // =========================
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/application/${id}/status`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(errData.message || "Failed to update status");
        return;
      }

      setApplicants((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status } : app))
      );
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  // =========================
  // Badge colors for statuses
  // =========================
  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "badge bg-secondary";
      case "Under Review":
        return "badge bg-warning text-dark";
      case "Interview Scheduled":
        return "badge bg-info text-dark";
      case "Accepted":
        return "badge bg-success";
      case "Rejected":
        return "badge bg-danger";
      default:
        return "badge bg-secondary";
    }
  };

  if (loading) return <p className="p-4">Loading applicants...</p>;

  return (
    <div className="company-wrapper">
      <div className="company-card">
        <h2 className="page-title">Applicants</h2>

        {applicants.length === 0 ? (
          <div className="text-center py-5">
            <h5>No applicants yet</h5>
            <p className="text-muted">Once students apply, they will appear here</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Internship</th>
                  <th>Status</th>
                  <th>Resume</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((applicant, idx) => {
                  const student = applicant.studentId || {};
                  const internship = applicant.internshipId || {};
                  return (
                    <tr key={applicant._id}>
                      <td>{idx + 1}</td>
                      <td>{student.name || "N/A"}</td>
                      <td>{internship.title || "N/A"}</td>
                      <td>
                        <span className={getStatusClass(applicant.status)}>
                          {applicant.status}
                        </span>
                      </td>
                      <td>
                        {student.resume ? (
                          <a
                            href= {student.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary"
                          >
                            View
                          </a>
                        ) : (
                          <span className="text-muted">Not uploaded</span>
                        )}
                      </td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-2">
                          {applicant.status !== "Accepted" &&
                            applicant.status !== "Rejected" && (
                              <>
                                <button
                                  className="btn btn-sm btn-warning"
                                  onClick={() =>
                                    updateStatus(applicant._id, "Under Review")
                                  }
                                >
                                  Under Review
                                </button>

                                <button
                                  className="btn btn-sm btn-info text-dark"
                                  onClick={() =>
                                    updateStatus(applicant._id, "Interview Scheduled")
                                  }
                                >
                                  Schedule Interview
                                </button>

                                <button
                                  className="btn btn-sm btn-success"
                                  onClick={() =>
                                    updateStatus(applicant._id, "Accepted")
                                  }
                                >
                                  Accept
                                </button>

                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() =>
                                    updateStatus(applicant._id, "Rejected")
                                  }
                                >
                                  Reject
                                </button>
                              </>
                            )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewApplicants;
// admin/src/pages/ApplicationsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/adminPages.css";

const API = "http://localhost:5000/api";

function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${API}/admin/applications`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ FILTER OUT DELETED INTERNSHIPS
      const filtered = res.data.filter(
        (app) => app.internshipId !== null
      );

      setApplications(filtered);

    } catch (err) {
      console.error(err);
      setError("Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">Admin Panel</div>
        <nav className="sidebar-nav">
          <a href="#">Dashboard</a>
          <a href="#">Students</a>
          <a href="#">Companies</a>
          <a href="#">Internships</a>
          <a href="#">Applications</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="page-header">
          <h2>Applications Monitoring</h2>
          <p>View all student applications with internship and company details.</p>
        </div>

        {loading && <p>Loading applications...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Internship</th>
                  <th>Company</th>
                  <th>Applied On</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      No applications found
                    </td>
                  </tr>
                ) : (
                  applications.map((a) => (
                    <tr key={a._id}>
                      <td>{a.studentId?.name || "NA"}</td>

                      {/* ✅ Safe display */}
                      <td>
                        {a.internshipId
                          ? a.internshipId.title
                          : "Internship Deleted"}
                      </td>

                      <td>
                        {a.internshipId?.companyId?.companyName || "-"}
                      </td>

                      <td>
                        {a.createdAt
                          ? new Date(a.createdAt).toLocaleDateString()
                          : "-"}
                      </td>

                      <td
                        className={
                          a.status === "Selected"
                            ? "approved"
                            : a.status === "Rejected"
                            ? "rejected"
                            : "pending"
                        }
                      >
                        {a.status || "Pending"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ApplicationsPage;
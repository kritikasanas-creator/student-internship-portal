import React, { useEffect, useState } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/student.css";
import "../../styles/applicationStatus.css";

function ApplicationStatus() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/application/student", {
          credentials: "include",
        });

        if (!res.ok) {
          const errData = await res.json();
          alert(errData.message || "Failed to fetch applications");
          return;
        }

        const data = await res.json();
        setApplications(data);
      } catch (err) {
        console.error(err);
        alert("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
      case "Under Review":
        return "status-badge review";
      case "Interview Scheduled":
        return "status-badge interview";
      case "Accepted":
        return "status-badge selected";
      case "Rejected":
        return "status-badge rejected";
      default:
        return "status-badge";
    }
  };

  return (
    <div>
      <StudentNavbar />
      <div className="student-layout">
        <StudentSidebar />
        <div className="student-content">
          <h2>Application Status</h2>

          {loading ? (
            <p style={{ marginTop: "20px" }}>Loading applications...</p>
          ) : applications.length === 0 ? (
            <p style={{ marginTop: "20px" }}>No applications yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="status-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.internshipId?.companyId?.companyName || "Company"}</td>
                      <td>{app.internshipId?.title || "Internship"}</td>
                      <td>
                        <span className={getStatusClass(app.status)}>
                          {app.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApplicationStatus;
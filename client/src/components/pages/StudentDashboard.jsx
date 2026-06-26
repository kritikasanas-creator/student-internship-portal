import React, { useEffect, useState } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/student.css";
import "../../styles/dashboard.css";

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in student profile
  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const token = localStorage.getItem("token");
        const studentData = JSON.parse(localStorage.getItem("student"));

        const res = await fetch(
          `http://localhost:5000/api/student/${studentData._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        setStudent(data);
      } catch (err) {
        console.error("Error fetching student profile:", err);
      }
    };
    fetchStudentData();
  }, []);

  // Fetch student applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/application/student", {
          credentials: "include",
        });
        const data = await res.json();
        setApplications(data);
      } catch (err) {
        console.error("Error fetching applications:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // Dashboard statistics
  const stats = {
    applied: applications.length,
    review: applications.filter(
      (a) => a.status === "Pending" || a.status === "Under Review"
    ).length,
    interviews: applications.filter(
      (a) => a.status === "Interview Scheduled"
    ).length,
    offers: applications.filter((a) => a.status === "Accepted").length,
  };

  // Status badge class
  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
      case "Under Review":
        return "status-badge review";
      case "Accepted":
        return "status-badge selected";
      case "Rejected":
        return "status-badge rejected";
      case "Interview Scheduled":
        return "status-badge interview";
      default:
        return "status-badge";
    }
  };

  if (loading) return <p className="p-4">Loading dashboard...</p>;

  return (
    <div>
      <StudentNavbar />
      <div className="student-layout">
        <StudentSidebar />

        <div className="student-content">
          {/* PROFILE CARD */}
          {student && (
            <div className="profile-card">
              <img
                src={
                  student.photo
                    ? `http://localhost:5000${student.photo}`
                    : "https://i.pravatar.cc/120"
                }
                alt="profile"
                className="profile-card-img"
              />
              <div className="profile-card-info">
                <h3>{student.name}</h3>
                <p>{student.course}</p>
                <p>
                  <strong>Skills:</strong> {student.skills || "N/A"}
                </p>
                {student.resume && (
                  <a
                    href={
                      student.resume.startsWith("http")
                        ? student.resume
                        : `http://localhost:5000${student.resume}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button className="resume-btn">View Resume</button>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Welcome Section */}
          <div className="dashboard-header">
            <h2>Welcome Back 👋</h2>
            <p>Track your internship applications and opportunities.</p>
          </div>

          {/* Statistics Cards */}
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>{stats.applied}</h3>
              <p>Applications</p>
            </div>
            <div className="dashboard-card">
              <h3>{stats.review}</h3>
              <p>Under Review</p>
            </div>
            <div className="dashboard-card">
              <h3>{stats.interviews}</h3>
              <p>Interviews</p>
            </div>
            <div className="dashboard-card">
              <h3>{stats.offers}</h3>
              <p>Offer Received</p>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="dashboard-section">
            <h3>Recent Applications</h3>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(0, 5).map((app) => (
                  <tr key={app._id}>
                    <td>{app.internshipId?.companyId?.companyName || "Company"}</td>
                    <td>{app.internshipId?.title || "Internship"}</td>
                    <td className={getStatusClass(app.status)}>{app.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
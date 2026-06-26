import React, { useEffect, useState } from "react";
import "../styles/company.css";

function ManageInternships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // ✅ FETCH COMPANY INTERNSHIPS
  // =========================
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/internships/company",
          {
            credentials: "include", // ✅ session-based auth
          }
        );

        const data = await res.json();

        if (!res.ok) {
          alert(data.message || "Failed to load internships");
          return;
        }

        setInternships(data);

      } catch (err) {
        console.error("Fetch Error:", err);
        alert("Server not responding");
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  // =========================
  // ✅ DELETE INTERNSHIP
  // =========================
  const deleteInternship = async (id) => {
    if (!window.confirm("Are you sure you want to delete this internship?")) {
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/internships/${id}`,
        {
          method: "DELETE",
          credentials: "include", // ✅ session
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      alert("Internship deleted successfully");

      setInternships(
        internships.filter((intern) => intern._id !== id)
      );

    } catch (err) {
      console.error("Delete Error:", err);
      alert("Server error");
    }
  };

  // =========================
  // ✅ LOADING STATE
  // =========================
  if (loading) {
    return <p className="p-3">Loading internships...</p>;
  }

  return (
    <div className="company-wrapper">
      <div className="company-card">

        <h2 className="page-title">Manage Internships</h2>

        {internships.length === 0 ? (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No internships posted yet
          </p>
        ) : (
          <div className="table-container">

            <table className="table">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {internships.map((intern) => (
                  <tr key={intern._id}>

                    <td>{intern.title}</td>
                    <td>{intern.location}</td>
                    <td>{intern.duration}</td>

                    <td>
                      <span className="status-badge">
                        {intern.status || "Open"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteInternship(intern._id)}
                      >
                        Delete
                      </button>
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

export default ManageInternships;
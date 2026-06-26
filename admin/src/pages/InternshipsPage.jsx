import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/adminPages.css";

const API = "http://localhost:5000/api";

function InternshipsPage() {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState(""); // ✅ search state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API}/admin/internships`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInternships(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load internships");
    } finally {
      setLoading(false);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this internship?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API}/admin/internships/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInternships((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete internship");
    }
  };

  // ✅ Filter logic
  const filteredInternships = internships.filter((item) =>
    `${item.title} ${item.location} ${item.stipend} ${item.duration} ${
      item.companyId?.companyName || ""
    }`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">Admin Panel</div>
        <nav className="sidebar-nav">
          <a href="#">Dashboard</a>
          <a href="#">Students</a>
          <a href="#">Companies</a>
          <a className="active" href="#">Internships</a>
          <a href="#">Applications</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* Main */}
      <main className="dashboard-main">
        <div className="page-header">
          <h2>Manage Internships</h2>

          {/* ✅ Search Input */}
          <input
            type="text"
            placeholder="Search internships..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span className="count-badge">
            Total: {filteredInternships.length}
          </span>
        </div>

        {loading && <p>Loading internships...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Stipend</th>
                  <th>Duration</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredInternships.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty">
                      No internships found
                    </td>
                  </tr>
                ) : (
                  filteredInternships.map((internship) => (
                    <tr key={internship._id}>
                      <td>
                        {internship.companyId
                          ? internship.companyId.companyName
                          : <span className="deleted">Company Deleted</span>}
                      </td>
                      <td>{internship.title || "-"}</td>
                      <td>{internship.location || "-"}</td>
                      <td>{internship.stipend || "N/A"}</td>
                      <td>{internship.duration || "-"}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(internship._id)}
                        >
                          Delete
                        </button>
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

export default InternshipsPage;
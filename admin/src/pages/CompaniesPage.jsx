import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import "../styles/adminPages.css";

function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Fetch companies from backend
  const fetchCompanies = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/admin/companies", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCompanies(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch companies");
    } finally {
      setLoading(false);
    }
  };

  // Delete a company
  const deleteCompany = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/admin/companies/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCompanies(companies.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete company");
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
          <a className="active" href="#">Companies</a>
          <a href="#">Internships</a>
          <a href="#">Applications</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="page-header">
          <h3>Manage Companies</h3>
          <span>Total Companies: {companies.length}</span>
        </div>

        {loading && <p>Loading companies...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="cards-container">
            {companies.length === 0 ? (
              <p>No companies found</p>
            ) : (
              companies.map((company) => (
                <div className="company-card" key={company._id}>
                  {company.logo ? (
                    <img
                      src={`http://localhost:5000/uploads/${company.logo}`}
                      alt={company.companyName}
                      className="company-logo"
                    />
                  ) : (
                    <div className="company-logo-placeholder">No Logo</div>
                  )}

                  <h4>{company.companyName || "-"}</h4>
                  <p>{company.description?.substring(0, 80) || "-"}</p>
                  <p>
                    <strong>Email:</strong> {company.email || "-"}
                  </p>
                  <p>
                    <strong>Website:</strong>{" "}
                    {company.website ? (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {company.website}
                      </a>
                    ) : (
                      "-"
                    )}
                  </p>
                  <p>
                    <strong>Location:</strong> {company.location || "-"}
                  </p>

                  <button
                    className="delete-btn"
                    onClick={() => deleteCompany(company._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default CompaniesPage;
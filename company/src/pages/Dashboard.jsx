import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/company.css";

function Dashboard() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    internships: 0,
    applicants: 0,
    selected: 0,
  });

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/company/profile",
          { credentials: "include" }
        );

        const data = await res.json();

        if (res.ok) {
          setCompany(data.user);
        } else {
          const savedCompany = localStorage.getItem("company");
          if (savedCompany) {
            setCompany(JSON.parse(savedCompany));
          } else {
            window.location.href = "/login";
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

    const fetchStats = async () => {
  try {
    const res = await fetch(
      "http://localhost:5000/api/company/dashboard-stats",
      { credentials: "include" }
    );

    const data = await res.json();

    if (!res.ok) return;

    setStats(data);

  } catch (err) {
    console.error(err);
  }
};

    const loadData = async () => {
      await fetchCompany();
      await fetchStats();
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return <h5 className="text-center mt-5">Loading...</h5>;
  }

  return (
    <div className="container py-4">

      {/* HEADER */}
      <div className="card shadow-lg p-4 mb-4 border-0">
        <div className="row align-items-center">

          <div className="col-md-8 d-flex align-items-center gap-3">
            <img
              src={
                company?.logo
                  ? `http://localhost:5000/uploads/${company.logo}`
                  : "https://via.placeholder.com/80"
              }
              alt="logo"
              className="rounded"
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />

            <div>
              <h3 className="fw-bold mb-1">
                {company?.companyName}
              </h3>
              <p className="text-muted mb-0">{company?.email}</p>
            </div>
          </div>

          <div className="col-md-4 text-md-end mt-3 mt-md-0">
            <p className="mb-1">📍 {company?.location || "N/A"}</p>
            <p className="mb-0">🌐 {company?.website || "N/A"}</p>
          </div>

        </div>

        {company?.companyDescription && (
          <p className="mt-3 text-secondary">
            {company.companyDescription}
          </p>
        )}
      </div>

      {/* STATS */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h6 className="text-muted">Internships</h6>
            <h2 className="fw-bold text-primary">
              {stats.internships}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h6 className="text-muted">Applicants</h6>
            <h2 className="fw-bold">
              {stats.applicants}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <h6 className="text-muted">Selected</h6>
            <h2 className="fw-bold text-success">
              {stats.selected}
            </h2>
          </div>
        </div>

      </div>

      {/* ACTIONS */}
      <div className="card shadow-sm p-4 border-0">
        <h5 className="mb-3">Quick Actions</h5>

        <div className="d-flex flex-wrap gap-3">

          <a href="dashboard/post-internship" className="btn btn-primary">
            + Post Internship
          </a>

          <a href="dashboard/manage-internships" className="btn btn-outline-primary">
            Manage Internships
          </a>

          <a href="dashboard/selected-candidates" className="btn btn-outline-success">
            View Selected
          </a>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
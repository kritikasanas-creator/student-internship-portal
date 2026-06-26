import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

const API = "http://localhost:5000/api/admin";

function AdminDashboard() {
  const [totals, setTotals] = useState({
    students: 0,
    companies: 0,
    internships: 0,
    applications: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTotals = async () => {
      try {
        setLoading(true);
        const [studentsRes, companiesRes, internshipsRes, applicationsRes] =
          await Promise.all([
            axios.get(`${API}/students`, { withCredentials: true }),
            axios.get(`${API}/companies`, { withCredentials: true }),
            axios.get(`${API}/internships`, { withCredentials: true }),
            axios.get(`${API}/applications`, { withCredentials: true }),
          ]);

        setTotals({
          students: studentsRes.data.length,
          companies: companiesRes.data.length,
          internships: internshipsRes.data.length,
          applications: applicationsRes.data.length,
        });
        setError("");
      } catch (err) {
        console.error("Dashboard error:", err);
        setError("Failed to load dashboard data. Check server or CORS settings.");
      } finally {
        setLoading(false);
      }
    };

    loadTotals();
  }, []);

  if (loading) return <div className="dashboard-loading">Loading dashboard...</div>;
  if (error) return <div className="dashboard-error">{error}</div>;

  return (
    <div className="admin-dashboard">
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
        <header className="dashboard-header">
          <h1>Dashboard</h1>
        </header>

        {/* Stats Cards */}
        <section className="dashboard-cards">
          <div className="dashboard-card">
            <h2>Students</h2>
            <p className="dashboard-number">{totals.students}</p>
          </div>
          <div className="dashboard-card">
            <h2>Companies</h2>
            <p className="dashboard-number">{totals.companies}</p>
          </div>
          <div className="dashboard-card">
            <h2>Internships</h2>
            <p className="dashboard-number">{totals.internships}</p>
          </div>
          <div className="dashboard-card">
            <h2>Applications</h2>
            <p className="dashboard-number">{totals.applications}</p>
          </div>
        </section>

        {/* Website Details / Admin Capabilities */}
        <section className="dashboard-info">
          <h3>About This Website</h3>
          <p>
            This portal allows the admin to manage all core functionalities of the internship management system.
            The admin can:
          </p>
          <ul>
            <li>Manage student accounts – view, edit, or delete student profiles.</li>
            <li>Manage company accounts – view, edit, or delete company profiles.</li>
            <li>Post, update, or remove internship listings.</li>
            <li>Review and manage student applications for internships.</li>
            <li>Monitor overall statistics of students, companies, internships, and applications.</li>
            <li>Access system settings and perform administrative configurations.</li>
          </ul>
          <p>
            The dashboard provides a quick overview of the total number of students, companies, internships, 
            and applications in the system, giving the admin a clear snapshot of the website activity.
          </p>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
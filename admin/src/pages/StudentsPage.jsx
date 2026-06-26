import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import "../styles/adminPages.css";

function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState(""); // ✅ search state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/admin/students", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/admin/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStudents(students.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete student");
    }
  };

  // ✅ Filter logic
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course} ${student.skills}`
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
          <a href="#">Internships</a>
          <a href="#">Applications</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="page-header">
          <h3>Manage Students</h3>

          {/* ✅ Search Input */}
          <input
            type="text"
            placeholder="Search students..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading students...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Skills</th>
                  <th>Resume</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: "center" }}>
                      No students found
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>
                        {student.photo ? (
                          <img
                            src={`http://localhost:5000/uploads/${student.photo}`}
                            alt={student.name}
                            className="student-photo"
                          />
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>{student.name || "-"}</td>
                      <td>{student.email || "-"}</td>
                      <td>{student.phone || "-"}</td>
                      <td>{student.course || "-"}</td>
                      <td>{student.skills || "-"}</td>

                      <td>
                        {student.resume ? (
                          <a
                            href={student.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => deleteStudent(student._id)}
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

export default StudentsPage;
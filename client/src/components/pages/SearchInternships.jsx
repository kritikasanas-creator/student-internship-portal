import React, { useEffect, useState } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/student.css";
import "../../styles/internships.css";
import { api } from "../../api";

function SearchInternships() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appliedIds, setAppliedIds] = useState([]);

  // ✅ Fetch internships (FIXED ROUTE)
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await api.get("/internships", {
          params: { search, location },
        });

        setInternships(res.data);
      } catch (err) {
        console.error("Error fetching internships:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, [search, location]);

  // ✅ Fetch already applied internships
  useEffect(() => {
    const fetchApplied = async () => {
      try {
        const res = await api.get("/application/student", {
          withCredentials: true,
        });

        const ids = res.data.map(
          (app) => app.internshipId?._id
        );

        setAppliedIds(ids);
      } catch (err) {
        console.error("Error fetching applied internships:", err);
      }
    };

    fetchApplied();
  }, []);

  // ✅ Apply Internship
  const handleApply = async (internshipId) => {
    try {
      await api.post(
        "/application/apply",
        { internshipId },
        { withCredentials: true }
      );

      alert("Applied successfully!");

      setAppliedIds((prev) => [...prev, internshipId]);

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Already applied or error");
    }
  };

  return (
    <div>
      <StudentNavbar />

      <div className="student-layout">
        <StudentSidebar />

        <div className="student-content">
          <h2>Search Internships</h2>

          {/* 🔍 Search + Filter */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Search by role or company"
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <input
              type="text"
              placeholder="Filter by location"
              className="search-box"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* 📋 Internship List */}
          {loading ? (
            <p>Loading internships...</p>
          ) : (
            <div className="internship-list">
              {internships.length > 0 ? (
                internships.map((intern) => {
                  const isApplied = appliedIds.includes(intern._id);

                  return (
                    <div className="internship-card" key={intern._id}>
                      <h3>{intern.title}</h3>

                      <p>
                        <strong>Company:</strong> {intern.company}
                      </p>

                      <p>
                        <strong>Location:</strong> {intern.location}
                      </p>

                      <p>
                        <strong>Duration:</strong> {intern.duration}
                      </p>

                      {intern.stipend && (
                        <p>
                          <strong>Stipend:</strong> ₹{intern.stipend}
                        </p>
                      )}

                      <button
                        className="auth-submit"
                        onClick={() => handleApply(intern._id)}
                        disabled={isApplied}
                      >
                        {isApplied ? "Applied" : "Apply"}
                      </button>
                    </div>
                  );
                })
              ) : (
                <p>No internships found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchInternships;
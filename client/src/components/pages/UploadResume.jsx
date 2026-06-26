import React, { useState, useEffect } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/resume.css";

function UploadResume() {
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const studentData = JSON.parse(localStorage.getItem("student") || "{}");
  const studentId = studentData._id;

  // ✅ Fetch resume from profile
  useEffect(() => {
    const fetchResume = async () => {
      if (!studentId) return;

      try {
        const res = await fetch(
          `http://localhost:5000/api/student/profile`,
          {
            credentials: "include"
          }
        );

        const data = await res.json();

        if (data.user?.resume) {
          setResumeUrl(data.user.resume);
        }
      } catch (err) {
        console.error("Resume fetch error:", err);
      }
    };

    fetchResume();
  }, [studentId]);

  // File select
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!/(\.pdf|\.doc|\.docx)$/i.test(file.name)) {
      alert("Only PDF, DOC, or DOCX files are allowed");
      return;
    }

    setResumeFile(file);
  };

  // ✅ Upload / Update
  const handleUpload = async () => {
    if (!resumeFile) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);

      const res = await fetch(
        `http://localhost:5000/api/student/upload-resume/${studentId}`,
        {
          method: "POST",
          body: formData,
          credentials: "include"
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Upload failed");
        return;
      }

      alert("Resume uploaded successfully");

      // ✅ Correct field
      setResumeUrl(data.resume);
      setResumeFile(null);

    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete Resume
  const handleDelete = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/student/delete-resume/${studentId}`,
        {
          method: "DELETE",
          credentials: "include"
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      setResumeUrl("");
      alert("Resume deleted");

    } catch (err) {
      console.error(err);
      alert("Error deleting resume");
    }
  };

  return (
    <div>
      <StudentNavbar />

      <div className="student-layout">
        <StudentSidebar />

        <div className="student-content">
          <h2>Upload Resume</h2>

          <div className="resume-box">

            {/* Upload Area */}
            <label htmlFor="resume-upload" className="resume-upload-area">
              {resumeFile ? (
                <span>Selected File: {resumeFile.name}</span>
              ) : (
                <span>Click to upload your resume</span>
              )}

              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                hidden
              />
            </label>

            {/* Upload Button */}
            <button
              className="auth-submit"
              onClick={handleUpload}
              disabled={loading || !resumeFile}
            >
              {loading ? "Uploading..." : "Upload Resume"}
            </button>

            {/* Resume Display */}
            {resumeUrl && (
              <div style={{ marginTop: "20px" }}>
                <p>Current Resume:</p>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="auth-submit"
                >
                  View Resume
                </a>

                <button
                  onClick={handleDelete}
                  className="auth-submit"
                  style={{ marginLeft: "10px", background: "red" }}
                >
                  Delete
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadResume;
import React, { useEffect, useState } from "react";
import StudentNavbar from "./StudentNavbar";
import StudentSidebar from "./StudentSidebar";
import "../../styles/profileform.css";
import { api } from "../../api";

function StudentProfile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({});
  const [photoFile, setPhotoFile] = useState(null);

  // ✅ NEW
  const [resumeFile, setResumeFile] = useState(null);

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/student/profile", { withCredentials: true });
        setStudent(res.data.user);
        setFormData(res.data.user);
      } catch (err) {
        alert("Please login first");
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Profile update
  const handleUpdate = async () => {
    try {
      const form = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== undefined) form.append(key, formData[key]);
      });

      if (photoFile) form.append("photo", photoFile);

      const res = await api.put("/student/update-profile", form, {
        withCredentials: true,
      });

      setStudent(res.data.user);
      setFormData(res.data.user);
      setIsEdit(false);
      setPhotoFile(null);
      alert("Profile updated successfully");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  // ✅ Upload Resume
  const handleResumeUpload = async () => {
    try {
      if (!resumeFile) {
        alert("Select a file first");
        return;
      }

      // file validation
      if (!/(\.pdf|\.doc|\.docx)$/i.test(resumeFile.name)) {
        alert("Only PDF, DOC, DOCX allowed");
        return;
      }

      const form = new FormData();
      form.append("resume", resumeFile);

      const res = await api.post(
        `/student/upload-resume/${student._id}`,
        form,
        { withCredentials: true }
      );

      setStudent((prev) => ({
        ...prev,
        resume: res.data.resume,
      }));

      setResumeFile(null);
      alert("Resume uploaded successfully");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // ✅ Delete Resume
  const handleResumeDelete = async () => {
    try {
      await api.delete(`/student/delete-resume/${student._id}`, {
        withCredentials: true,
      });

      setStudent((prev) => ({
        ...prev,
        resume: "",
      }));

      alert("Resume deleted");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) return <p className="loading">Loading profile...</p>;
  if (!student) return <p>No student data found</p>;

  return (
    <div>
      <StudentNavbar />
      <div className="student-layout">
        <StudentSidebar />

        <div className="profile-wrapper">
          <div className="profile-card">

            {/* LEFT SIDE */}
            <div className="profile-left">
              <img
                src={
                  photoFile
                    ? URL.createObjectURL(photoFile)
                    : student.photo
                    ? `http://localhost:5000/uploads/${student.photo}`
                    : "https://i.pravatar.cc/120"
                }
                alt="profile"
                className="profile-photo"
              />
              <h3>{student.name}</h3>
              <p className="location">{student.course || "Course not specified"}</p>

              {!isEdit && (
                <button className="edit-btn" onClick={() => setIsEdit(true)}>
                  Edit Profile
                </button>
              )}
            </div>

            {/* RIGHT SIDE */}
            <div className="profile-right">

              {!isEdit ? (
                <>
                  <div className="info-box">
                    <label>Email</label>
                    <p>{student.email}</p>
                  </div>

                  <div className="info-box">
                    <label>Phone</label>
                    <p>{student.phone || "N/A"}</p>
                  </div>

                  <div className="info-box">
                    <label>Skills</label>
                    <p>{student.skills || "N/A"}</p>
                  </div>

                  {/* ✅ Resume Section */}
                  <div className="info-box">
                    <label>Resume</label>

                    {student.resume ? (
                      <>
                        <a
                          href={student.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="auth-submit"
                        >
                          View Resume
                        </a>

                        <button
                          onClick={handleResumeDelete}
                          className="cancel-btn"
                          style={{ marginLeft: "10px" }}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <p>No resume uploaded</p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <input name="name" value={formData.name || ""} onChange={handleChange} />
                  <input name="email" value={formData.email || ""} onChange={handleChange} />
                  <input name="phone" value={formData.phone || ""} onChange={handleChange} />
                  <input name="course" value={formData.course || ""} onChange={handleChange} />
                  <input name="skills" value={formData.skills || ""} onChange={handleChange} />

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files[0])}
                  />

                  {/* ✅ Resume Upload */}
                  <div style={{ marginTop: "10px" }}>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files[0])}
                    />

                    <button
                      onClick={handleResumeUpload}
                      className="save-btn"
                      style={{ marginLeft: "10px" }}
                    >
                      Upload Resume
                    </button>
                  </div>

                  <div className="btn-group">
                    <button className="save-btn" onClick={handleUpdate}>
                      Save
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() => {
                        setIsEdit(false);
                        setPhotoFile(null);
                        setFormData(student);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
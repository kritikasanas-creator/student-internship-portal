import React, { useEffect, useState } from "react";
import { api } from "../api";
import "../styles/company.css";

function CompanyProfile() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({});
  const [logoFile, setLogoFile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/company/profile", {
          withCredentials: true,
        });

        setCompany(res.data.user);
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

  const handleUpdate = async () => {
    try {
      const form = new FormData();

      Object.keys(formData).forEach((key) => {
        form.append(key, formData[key]);
      });

      if (logoFile) {
        form.append("logo", logoFile);
      }

      const res = await api.put("/company/update-profile", form, {
        withCredentials: true,
      });

      setCompany(res.data.user);
      setIsEdit(false);
      alert("Profile updated successfully");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <p className="loading">Loading profile...</p>;
  if (!company) return <p>No data found</p>;

  return (
    <div className="profile-wrapper">
      <div className="profile-card">

        {/* LEFT SIDE */}
        <div className="profile-left">
          <img
            src={
              company.logo
                ? `http://localhost:5000/uploads/${company.logo}`
                : "https://via.placeholder.com/120"
            }
            alt="logo"
            className="company-logo"
          />

          <h3>{company.companyName}</h3>
          <p className="location">{company.location}</p>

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
                <p>{company.email}</p>
              </div>

              <div className="info-box">
                <label>Website</label>
                <p>{company.website || "N/A"}</p>
              </div>

              <div className="info-box">
                <label>Description</label>
                <p>{company.description || "N/A"}</p>
              </div>
            </>
          ) : (
            <>
              <input
                name="companyName"
                value={formData.companyName || ""}
                onChange={handleChange}
                placeholder="Company Name"
              />

              <input
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                placeholder="Email"
              />

              <input
                name="website"
                value={formData.website || ""}
                onChange={handleChange}
                placeholder="Website"
              />

              <input
                name="location"
                value={formData.location || ""}
                onChange={handleChange}
                placeholder="Location"
              />

              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                placeholder="Description"
              />

              <input
                type="file"
                onChange={(e) => setLogoFile(e.target.files[0])}
              />

              <div className="btn-group">
                <button className="save-btn" onClick={handleUpdate}>
                  Save
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => setIsEdit(false)}
                >
                  Cancel
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default CompanyProfile;
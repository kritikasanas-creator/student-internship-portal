import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/adminPages.css";

function ReportsPage() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/reports");
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-page">
      <h2 className="page-title">Placement Reports</h2>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Company</th>
            <th>Internship</th>
            <th>Domain</th>
            <th>Offer Letter</th>
            <th>Issue Date</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report) => (
            <tr key={report._id}>
              <td>{report.studentId.name}</td>
              <td>{report.companyId.companyName}</td>
              <td>{report.internshipId.title}</td>
              <td>{report.internshipId.domain}</td>
              <td>
                <a
                  href={report.offerFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              </td>
              <td>{new Date(report.issueDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReportsPage;
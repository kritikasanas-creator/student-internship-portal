import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import "../styles/adminPages.css";

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/admin/messages", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/admin/messages/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(messages.filter((m) => m._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete message");
    }
  };

  return (
    <div className="admin-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">Admin Panel</div>
        <nav className="sidebar-nav">
          <a href="#">Dashboard</a>
          <a href="#">Students</a>
          <a href="#">Companies</a>
          <a href="#">Internships</a>
          <a href="#">Applications</a>
          <a href="#">Messages</a>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="page-header">
          <h2>Messages / Queries</h2>
        </div>

        {loading && <p className="loading-text">Loading messages...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="no-data">
                      No messages found
                    </td>
                  </tr>
                ) : (
                  messages.map((m) => (
                    <tr key={m._id}>
                      <td>{m.name || "-"}</td>
                      <td>{m.email || "-"}</td>
                      <td>{m.subject || "-"}</td>
                      <td className="message-text">
                        {m.message ? m.message.substring(0, 100) + "..." : "-"}
                      </td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => deleteMessage(m._id)}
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

export default MessagesPage;
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="sidebar"
      style={{
        width: "220px",
        background: "#1e293b",
        minHeight: "100vh",
        color: "#fff",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>EMS Dashboard</h2>
      <nav className="sidebar-nav">
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/users" style={{ color: "#fff", textDecoration: "none" }}>
              🧑‍💻 Users
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/events"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              🎉 Events
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/registrations"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              📝 Registrations
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/tickets"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              🎟️ Tickets
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/feedbacks"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              💬 Feedbacks
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/organizers"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              🧑‍🏫 Organizers
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

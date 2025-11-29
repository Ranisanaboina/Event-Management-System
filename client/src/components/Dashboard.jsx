import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { FaInstagram, FaFacebook } from "react-icons/fa";

const Dashboard = () => {
  const offers = [
    {
      name: "🎂 Birthday Party",
      color: "#fef3c7",
      discount: "50% OFF 🎉",
    },
    {
      name: "💍 Marriage Ceremony",
      color: "#e0f2fe",
      discount: "50% OFF 💖",
    },
    {
      name: "🎭 Cultural Function",
      color: "#ede9fe",
      discount: "50% OFF 🎊",
    },
    {
      name: "🎉 Reception Event",
      color: "#dcfce7",
      discount: "50% OFF 💫",
    },
    {
      name: "🎈 Freshers Party",
      color: "#fae8ff",
      discount: "50% OFF 🌟",
    },
    {
      name: "🎓 Farewell Function",
      color: "#fee2e2",
      discount: "50% OFF ❤️",
    },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9" }}>
      {/* Sidebar stays */}
      <Sidebar />

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "linear-gradient(135deg, #a8edea, #fed6e3)",
        }}
      >
        {/* Social Media Icons */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "20px",
            fontSize: "1.8rem",
            marginBottom: "15px",
          }}
        >
          <a
            href="https://www.instagram.com/default_user"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#e1306c",
              textDecoration: "none",
              transition: "transform 0.3s",
            }}
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.facebook.com/default_user"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#1877f2",
              textDecoration: "none",
              transition: "transform 0.3s",
            }}
          >
            <FaFacebook />
          </a>
        </div>

        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            color: "#0f172a",
            fontSize: "2.5rem",
            fontWeight: "700",
            marginBottom: "30px",
            textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          🎪 Event Management System for Online 🎉
        </h1>

        {/* Offers Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
            marginBottom: "40px",
          }}
        >
          {offers.map((offer, index) => (
            <div
              key={index}
              style={{
                background: offer.color,
                borderRadius: "16px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                padding: "20px",
                textAlign: "center",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
              }}
            >
              <h3 style={{ fontSize: "1.3rem", color: "#111" }}>
                {offer.name}
              </h3>
              <p
                style={{
                  color: "#2563eb",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                }}
              >
                {offer.discount}
              </p>
              <button
                style={{
                  background: "linear-gradient(90deg, #6366f1, #a855f7)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  padding: "8px 14px",
                  marginTop: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                }}
              >
                🎟️ Book Now
              </button>
            </div>
          ))}
        </div>

        {/* Outlet for Sub Pages */}
        <div
          style={{
            background: "#fff",
            borderRadius: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            padding: "20px",
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

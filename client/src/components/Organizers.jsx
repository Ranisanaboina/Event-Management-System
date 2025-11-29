import React from "react";
import { useNavigate } from "react-router-dom";

const Organizers = () => {
  const navigate = useNavigate();

  // 6 Default Organizer Profiles
  const organizers = [
    {
      id: 1,
      name: "Aarav Mehta",
      event: "Birthday Party 🎂",
      city: "Mumbai",
      phone: "9876543210",
      study: "B.Tech in Computer Science",
      gender: "male",
      avatar: "https://cdn-icons-png.flaticon.com/512/706/706797.png",
    },
    {
      id: 2,
      name: "Diya Sharma",
      event: "Marriage Ceremony 💍",
      city: "Jaipur",
      phone: "9988776655",
      study: "M.Tech in Event Management",
      gender: "female",
      avatar: "https://cdn-icons-png.flaticon.com/512/706/706830.png",
    },
    {
      id: 3,
      name: "Rahul Verma",
      event: "Cultural Function 🎭",
      city: "Delhi",
      phone: "9090909090",
      study: "B.Tech in Mechanical",
      gender: "male",
      avatar: "https://cdn-icons-png.flaticon.com/512/2202/2202112.png",
    },
    {
      id: 4,
      name: "Sneha Iyer",
      event: "Reception 🎉",
      city: "Chennai",
      phone: "9123456789",
      study: "M.Tech in Electronics",
      gender: "female",
      avatar: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
    },
    {
      id: 5,
      name: "Karan Patel",
      event: "Freshers Party 🎈",
      city: "Bangalore",
      phone: "9098765432",
      study: "B.Tech in IT",
      gender: "male",
      avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
    },
    {
      id: 6,
      name: "Riya Das",
      event: "Farewell 🎓",
      city: "Kolkata",
      phone: "9001234567",
      study: "M.Tech in Computer Science",
      gender: "female",
      avatar: "https://cdn-icons-png.flaticon.com/512/2922/2922561.png",
    },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #a8edea, #fed6e3)",
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          color: "#333",
          marginBottom: "20px",
          fontWeight: "700",
        }}
      >
        🌟 Event Organizers Profiles
      </h1>

      {/* Dashboard Button */}
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          backgroundColor: "#2563eb",
          color: "#fff",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          fontSize: "1rem",
          cursor: "pointer",
          marginBottom: "30px",
          boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
        }}
      >
        ⬅️ Back to Dashboard
      </button>

      {/* Organizer Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {organizers.map((org) => (
          <div
            key={org.id}
            style={{
              background: "#fff",
              borderRadius: "20px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              padding: "25px",
              textAlign: "center",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={org.avatar}
              alt={org.name}
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                marginBottom: "10px",
              }}
            />
            <h2 style={{ color: "#111", fontSize: "1.3rem" }}>{org.name}</h2>
            <p style={{ color: "#555", fontSize: "1rem", margin: "5px 0" }}>
              🎊 <b>{org.event}</b>
            </p>
            <p style={{ color: "#444", margin: "4px 0" }}>🏙️ {org.city}</p>
            <p style={{ color: "#444", margin: "4px 0" }}>📱 {org.phone}</p>
            <p style={{ color: "#444", margin: "4px 0" }}>🎓 {org.study}</p>
            <button
              style={{
                backgroundColor: "#10b981",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "8px 16px",
                marginTop: "12px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.9rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#059669")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#10b981")
              }
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Organizers;

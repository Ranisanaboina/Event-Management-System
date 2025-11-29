import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Tickets = () => {
  const navigate = useNavigate();
  const [bookedEvent, setBookedEvent] = useState(null);

  // Event data (you can later fetch from backend)
  const eventList = [
    {
      name: "Marriage",
      description:
        "Celebrate this grand occasion with stunning decorations, music, food, and joyful memories for families and friends.",
      cost: "₹10,00,000",
      image: "/marriage.jpg",
    },
    {
      name: "Birthday",
      description:
        "Celebrate your birthday with cakes, lights, music, and laughter. Make every year’s celebration memorable!",
      cost: "₹1,00,000",
      image: "/birthday.jpg",
    },
    {
      name: "Reception",
      description:
        "Host a beautiful reception filled with elegant lighting, music, and heartfelt speeches to celebrate togetherness.",
      cost: "₹2,00,000",
      image: "/reception.jpg",
    },
    {
      name: "Freshers Party",
      description:
        "Welcome new students with dance, games, and fun-filled activities to mark a new beginning of their college life.",
      cost: "₹5,00,000",
      image: "/freshersparty.jpg",
    },
    {
      name: "Farewell",
      description:
        "Say goodbye to your seniors with emotions, speeches, and joyful moments in a well-decorated hall.",
      cost: "₹4,00,000",
      image: "/farewell.jpg",
    },
    {
      name: "Function",
      description:
        "Organize a successful function with stage setup, sound system, seating, and refreshments for all guests.",
      cost: "₹3,00,000",
      image: "/function.jpg",
    },
  ];

  const handleBookNow = (eventName) => {
    setBookedEvent(eventName);
    alert(`🎟️ Ticket booked successfully for ${eventName}!`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #f4f8ff, #e8efff)",
        padding: "40px 20px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Dashboard Button */}
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      {/* Page Title */}
      <h1
        style={{
          textAlign: "center",
          color: "#0d47a1",
          fontSize: "36px",
          fontWeight: "600",
          marginBottom: "40px",
        }}
      >
        🎟️ Book Your Event Tickets
      </h1>

      {/* Events Display */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "25px",
        }}
      >
        {eventList.map((event, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "16px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={event.image}
              alt={event.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h2
                style={{
                  color: "#1565c0",
                  fontSize: "24px",
                  marginBottom: "10px",
                }}
              >
                {event.name}
              </h2>
              <p
                style={{
                  fontSize: "15px",
                  color: "#444",
                  lineHeight: "1.6",
                  marginBottom: "15px",
                }}
              >
                {event.description}
              </p>
              <h3
                style={{
                  color: "#2e7d32",
                  fontWeight: "600",
                  marginBottom: "10px",
                }}
              >
                💰 Cost: {event.cost}
              </h3>

              <button
                onClick={() => handleBookNow(event.name)}
                style={{
                  background:
                    bookedEvent === event.name ? "#2e7d32" : "#1976d2",
                  color: "#fff",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "background 0.3s ease",
                }}
              >
                {bookedEvent === event.name ? "✅ Booked" : "🎫 Book Now"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tickets;

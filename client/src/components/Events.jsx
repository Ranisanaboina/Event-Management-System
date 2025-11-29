import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fallback static data (in case backend is empty)
  const fallbackEvents = [
    {
      eventName: "Marriage",
      eventDate: "2025-11-10",
      location: "Hyderabad Convention Center",
      description:
        "A grand wedding ceremony with full decoration and catering.",
    },
    {
      eventName: "Birthday",
      eventDate: "2025-12-01",
      location: "Paradise Hall",
      description: "Celebrate a colorful and joyful birthday party.",
    },
    {
      eventName: "Reception",
      eventDate: "2025-11-20",
      location: "Marigold Banquet Hall",
      description: "Elegant reception event with lighting and music.",
    },
    {
      eventName: "FreshersParty",
      eventDate: "2025-11-15",
      location: "College Auditorium",
      description: "A vibrant freshers party welcoming new students!",
    },
    {
      eventName: "Farewell",
      eventDate: "2025-11-30",
      location: "Crystal Palace",
      description: "A touching farewell celebration for outgoing students.",
    },
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/events");
        const data = await res.json();

        // If backend returns no data, show fallback events
        if (Array.isArray(data) && data.length > 0) {
          setEvents(data);
        } else {
          setEvents(fallbackEvents);
        }
      } catch (err) {
        console.error("Error fetching events:", err);
        setEvents(fallbackEvents);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Image URLs (put your images in /public folder)
  const eventImages = {
    Marriage: "/marriage.jpg",
    Birthday: "/birthday.jpg",
    Reception: "/reception.jpg",
    FreshersParty: "/freshersparty.jpg",
    Farewell: "/farewell.jpg",
  };

  // Event costs
  const eventCosts = {
    Marriage: "₹10,00,000",
    Birthday: "₹1,00,000",
    Reception: "₹2,00,000",
    FreshersParty: "₹5,00,000",
    Farewell: "₹4,00,000",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #f3f6ff, #e3ecff)",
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
        🌟 Explore Beautiful Events
      </h1>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading events...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "25px",
          }}
        >
          {events.map((event, index) => {
            const image =
              eventImages[event.eventName] ||
              "https://cdn.pixabay.com/photo/2016/11/29/12/54/beach-wedding-1867663_960_720.jpg";
            const cost = eventCosts[event.eventName] || "₹50,000";

            return (
              <div
                key={index}
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                  overflow: "hidden",
                  transition: "transform 0.4s ease, box-shadow 0.4s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={image}
                  alt={event.eventName}
                  style={{
                    width: "100%",
                    height: "300px",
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
                    {event.eventName}
                  </h2>
                  <p
                    style={{ color: "#444", fontSize: "15px", margin: "4px 0" }}
                  >
                    📅 {event.eventDate}
                  </p>
                  <p
                    style={{ color: "#555", fontSize: "15px", margin: "4px 0" }}
                  >
                    📍 {event.location}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#777",
                      margin: "6px 0 12px 0",
                    }}
                  >
                    {event.description}
                  </p>

                  <h3
                    style={{
                      color: "#2e7d32",
                      fontWeight: "600",
                      fontSize: "18px",
                    }}
                  >
                    💰 Event Cost: {cost}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Events;

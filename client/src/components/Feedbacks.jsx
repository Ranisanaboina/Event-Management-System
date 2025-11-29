import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Add this line

const Feedbacks = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem("feedbacks");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    city: "",
    rating: "",
    comment: "",
    improvement: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingIndex !== null) {
      const updated = [...feedbacks];
      updated[editingIndex] = formData;
      setFeedbacks(updated);
      setEditingIndex(null);
    } else {
      setFeedbacks([...feedbacks, formData]);
    }

    setFormData({
      name: "",
      age: "",
      phone: "",
      city: "",
      rating: "",
      comment: "",
      improvement: "",
    });
  };

  const handleEdit = (index) => {
    setFormData(feedbacks[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updated = feedbacks.filter((_, i) => i !== index);
    setFeedbacks(updated);
  };

  const gradient = "linear-gradient(135deg, #ffdee9 0%, #b5fffc 100%)";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: gradient,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      {/* Dashboard Button */}
      <div
        style={{
          textAlign: "right",
          width: "100%",
          maxWidth: "800px",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() => navigate("/dashboard")} // ✅ Works now
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      <h1
        style={{
          textAlign: "center",
          color: "#2c5282",
          fontSize: "2.5rem",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        💬 Event Feedback Form
      </h1>

      {/* Feedback Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          padding: "20px 30px",
          maxWidth: "600px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="👤 Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        />

        <input
          type="number"
          name="age"
          placeholder="🎂 Your Age"
          value={formData.age}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="tel"
          name="phone"
          placeholder="📞 Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          name="city"
          placeholder="🏙️ City"
          value={formData.city}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <label style={{ fontWeight: "600" }}>🌟 Your Rating:</label>
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        >
          <option value="">Select Rating</option>
          <option value="Excellent">🌈 Excellent 😍</option>
          <option value="Very Good">✨ Very Good 😊</option>
          <option value="Good">👍 Good 🙂</option>
          <option value="Medium">😐 Medium 😶</option>
          <option value="Average">🤔 Average 😕</option>
          <option value="Bad">🙁 Bad 😞</option>
          <option value="Very Bad">💔 Very Bad 😡</option>
        </select>

        {formData.rating === "Very Bad" && (
          <div>
            <label style={{ fontWeight: "600" }}>
              ❓ How can we improve this website?
            </label>
            <input
              type="text"
              name="improvement"
              placeholder="💡 Enter your suggestion..."
              value={formData.improvement}
              onChange={handleChange}
              style={{
                padding: "10px",
                borderRadius: "10px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
          </div>
        )}

        <textarea
          name="comment"
          placeholder="📝 Write your feedback..."
          value={formData.comment}
          onChange={handleChange}
          rows="3"
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            padding: "12px",
            background:
              editingIndex !== null
                ? "linear-gradient(90deg, #38b2ac, #319795)"
                : "linear-gradient(90deg, #667eea, #764ba2)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "0.3s ease",
          }}
        >
          {editingIndex !== null ? "✏️ Update Feedback" : "🚀 Submit Feedback"}
        </button>
      </form>

      {/* Feedback Table */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          marginTop: "30px",
          padding: "20px",
          maxWidth: "800px",
          width: "100%",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#2c5282",
            marginBottom: "10px",
          }}
        >
          📋 Submitted Feedbacks
        </h2>

        {feedbacks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555" }}>
            No feedback yet 😅
          </p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
            }}
          >
            <thead style={{ background: "#ebf8ff" }}>
              <tr>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  👤 Name
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  🏙️ City
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  ⭐ Rating
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  💬 Feedback
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  ⚙️ Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb, index) => (
                <tr key={index}>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {fb.name}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {fb.city}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {fb.rating}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {fb.comment}
                  </td>
                  <td
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      display: "flex",
                      gap: "8px",
                      justifyContent: "center",
                    }}
                  >
                    <button
                      onClick={() => handleEdit(index)}
                      style={{
                        background: "#48bb78",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      style={{
                        background: "#f56565",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Feedbacks;

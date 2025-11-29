import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation

const Registrations = () => {
  const navigate = useNavigate(); // ✅ navigation hook

  const [formData, setFormData] = useState({
    eventName: "",
    budget: "",
    decoration: "no",
    decorationType: "",
    decorationCost: "",
    foodRequired: "no",
    foodItems: "",
    foodAmount: "",
  });

  const [registrations, setRegistrations] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Decoration cost options
  const decorationCosts = {
    balloon: [20000, 40000, 60000],
    flowers: [20000, 50000, 100000],
    paper: [30000, 40000, 100000],
    leafs: [10000, 20000, 50000, 100000],
    lights: [50000, 100000, 200000, 500000],
  };

  // Handle changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "decoration" && value === "no"
        ? { decorationType: "", decorationCost: "" }
        : {}),
      ...(name === "foodRequired" && value === "no"
        ? { foodItems: "", foodAmount: "" }
        : {}),
    }));
  };

  // Handle save
  const handleSave = () => {
    if (!formData.eventName || !formData.budget) {
      alert("Please fill required fields!");
      return;
    }
    if (editIndex !== null) {
      const updated = [...registrations];
      updated[editIndex] = formData;
      setRegistrations(updated);
      setEditIndex(null);
    } else {
      setRegistrations([...registrations, formData]);
    }
    setFormData({
      eventName: "",
      budget: "",
      decoration: "no",
      decorationType: "",
      decorationCost: "",
      foodRequired: "no",
      foodItems: "",
      foodAmount: "",
    });
  };

  // Handle edit
  const handleEdit = (index) => {
    setFormData(registrations[index]);
    setEditIndex(index);
  };

  // Handle delete
  const handleDelete = (index) => {
    const updated = registrations.filter((_, i) => i !== index);
    setRegistrations(updated);
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* ✅ Dashboard button */}
      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "#1976d2",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ⬅ Dashboard
        </button>
      </div>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "16px",
          padding: "30px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#1976d2" }}>
          🎉 Event Registration Form
        </h2>

        {/* Event Name */}
        <label>Event Name:</label>
        <select
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">-- Select Event --</option>
          <option value="Birthday">Birthday</option>
          <option value="Marriage">Marriage</option>
          <option value="Function">Function</option>
          <option value="Reception">Reception</option>
          <option value="Freshers Party">Freshers Party</option>
          <option value="Farewell">Farewell</option>
        </select>

        {/* Budget */}
        <label>Budget (₹):</label>
        <select
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">-- Select Budget --</option>
          <option value="10000">₹10,000</option>
          <option value="15000">₹15,000</option>
          <option value="50000">₹50,000</option>
          <option value="100000">₹1,00,000</option>
          <option value="200000">₹2,00,000</option>
          <option value="500000">₹5,00,000</option>
        </select>

        {/* Decoration */}
        <label>Do you want decoration?</label>
        <select
          name="decoration"
          value={formData.decoration}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>

        {/* Decoration type */}
        {formData.decoration === "yes" && (
          <>
            <label>Decoration Type:</label>
            <select
              name="decorationType"
              value={formData.decorationType}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">-- Select Type --</option>
              <option value="balloon">Balloon</option>
              <option value="flowers">Flowers</option>
              <option value="paper">Paper</option>
              <option value="leafs">Leafs</option>
              <option value="lights">Lights</option>
            </select>

            {/* Decoration cost */}
            {formData.decorationType && (
              <>
                <label>Decoration Cost:</label>
                <select
                  name="decorationCost"
                  value={formData.decorationCost}
                  onChange={handleChange}
                  style={styles.input}
                >
                  <option value="">-- Select Cost --</option>
                  {decorationCosts[formData.decorationType].map((cost, i) => (
                    <option key={i} value={cost}>
                      ₹{cost.toLocaleString()}
                    </option>
                  ))}
                </select>
              </>
            )}
          </>
        )}

        {/* Food */}
        <label>Do you want to order food?</label>
        <select
          name="foodRequired"
          value={formData.foodRequired}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>

        {formData.foodRequired === "yes" && (
          <>
            <label>Food Items:</label>
            <input
              type="text"
              name="foodItems"
              value={formData.foodItems}
              onChange={handleChange}
              placeholder="Enter food items..."
              style={styles.input}
            />
            <label>Food Amount (₹):</label>
            <input
              type="number"
              name="foodAmount"
              value={formData.foodAmount}
              onChange={handleChange}
              placeholder="Enter total food cost"
              style={styles.input}
            />
          </>
        )}

        <button style={styles.saveButton} onClick={handleSave}>
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </div>

      {/* Show Saved Registrations */}
      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <h3>📋 Registered Events</h3>
        {registrations.length === 0 ? (
          <p>No registrations yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Budget</th>
                <th>Decoration</th>
                <th>Food</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r, i) => (
                <tr key={i}>
                  <td>{r.eventName}</td>
                  <td>₹{r.budget}</td>
                  <td>
                    {r.decoration === "yes"
                      ? `${r.decorationType} - ₹${r.decorationCost}`
                      : "No"}
                  </td>
                  <td>
                    {r.foodRequired === "yes"
                      ? `${r.foodItems} - ₹${r.foodAmount}`
                      : "No"}
                  </td>
                  <td>
                    <button
                      style={styles.editButton}
                      onClick={() => handleEdit(i)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(i)}
                    >
                      Delete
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

const styles = {
  input: {
    width: "100%",
    padding: "8px",
    margin: "6px 0 12px 0",
    borderRadius: "8px",
    border: "1px solid #90caf9",
  },
  saveButton: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "16px",
  },
  table: {
    width: "90%",
    margin: "0 auto",
    borderCollapse: "collapse",
    background: "#fff",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
  },
  editButton: {
    background: "#4caf50",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    marginRight: "6px",
  },
  deleteButton: {
    background: "#f44336",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
  },
};

export default Registrations;

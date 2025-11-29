// server/server.js
import "dotenv/config"; // automatically loads .env
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Import route files
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import organizerRoutes from "./routes/organizerRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const DB = process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(DB, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });

// Routes
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/feedbacks", feedbackRoutes);
app.use("/api/organizers", organizerRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("🎉 Event Management API is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

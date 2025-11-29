import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    event_name: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    venue: { type: String },
    date: { type: Date, required: true },
    time: { type: String },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, default: "upcoming" }, // upcoming | completed | cancelled
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event; // ✅ ES Module default export

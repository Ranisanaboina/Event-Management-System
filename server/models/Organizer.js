import mongoose from "mongoose";

const organizerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    contact_no: { type: String },
    organization_name: { type: String },
    events_hosted: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }],
  },
  { timestamps: true }
);

const Organizer = mongoose.model("Organizer", organizerSchema);

export default Organizer; // ✅ Important

const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    event_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    registration_date: { type: Date, default: Date.now },
    payment_status: { type: String, default: "unpaid" }, // paid | unpaid
  },
  { timestamps: true }
);

module.exports = mongoose.model("Registration", registrationSchema);

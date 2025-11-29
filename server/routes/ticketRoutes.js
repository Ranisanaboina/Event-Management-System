import express from "express";
import Ticket from "../models/Ticket.js"; // Make sure Ticket.js has default export

const router = express.Router();

// ➤ Create Ticket
router.post("/", async (req, res) => {
  try {
    const ticket = new Ticket(req.body);
    await ticket.save();
    res.status(201).json({ message: "Ticket created", ticket });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Read all Tickets
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find().populate("event_id user_id");
    res.json(tickets);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Update Ticket
router.put("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Ticket updated", ticket });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Delete Ticket
router.delete("/:id", async (req, res) => {
  try {
    await Ticket.findByIdAndDelete(req.params.id);
    res.json({ message: "Ticket deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Default export for ES Modules
export default router;

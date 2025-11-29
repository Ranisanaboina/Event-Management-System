import express from "express";
import Event from "../models/Event.js"; // note the .js extension

const router = express.Router();

// ➤ Create
router.post("/", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json({ message: "Event created", event });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Read all
router.get("/", async (req, res) => {
  const events = await Event.find().populate("created_by", "username email");
  res.json(events);
});

// ➤ Update
router.put("/:id", async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Event updated", event });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Delete
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Export default for ES Module
export default router;

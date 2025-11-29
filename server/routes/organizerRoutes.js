import express from "express";
import Organizer from "../models/Organizer.js"; // default export

const router = express.Router();

// ➤ Create Organizer
router.post("/", async (req, res) => {
  try {
    const organizer = new Organizer(req.body);
    await organizer.save();
    res.status(201).json({ message: "Organizer created", organizer });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Read all
router.get("/", async (req, res) => {
  try {
    const organizers = await Organizer.find();
    res.json(organizers);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Update
router.put("/:id", async (req, res) => {
  try {
    const organizer = await Organizer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Organizer updated", organizer });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Delete
router.delete("/:id", async (req, res) => {
  try {
    await Organizer.findByIdAndDelete(req.params.id);
    res.json({ message: "Organizer deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router; // ✅ Important

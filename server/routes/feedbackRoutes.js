import express from "express";
import Feedback from "../models/Feedback.js"; // ensure default export in Feedback.js

const router = express.Router();

// ➤ Create feedback
router.post("/", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.status(201).json({ message: "Feedback created", feedback });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Get all feedbacks
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate("user", "username email");
    res.json(feedbacks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Update feedback
router.put("/:id", async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Feedback updated", feedback });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ➤ Delete feedback
router.delete("/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: "Feedback deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Default export for ES Modules
export default router;

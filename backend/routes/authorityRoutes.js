const express = require("express");
const router = express.Router();
const { isLoggedIn, checkRole } = require("../middleware/authMiddleware");
const Complaint = require("../models/complaint");

// Authority Dashboard
router.get("/dashboard", isLoggedIn, checkRole("authority"), async (req, res) => {
  try {
    const complaints = await Complaint.find().populate("student");
  res.render("authority/dashboard", { complaints: [] });

  } catch (err) {
    console.log(err);
    res.send("Error loading authority dashboard");
  }
});

// Update complaint status
router.post("/update/:id", isLoggedIn, checkRole("authority"), async (req, res) => {
  try {
    const { status, resolutionNotes } = req.body;

    await Complaint.findByIdAndUpdate(req.params.id, {
      status,
      resolutionNotes,
    });

    res.redirect("/authority/dashboard");
  } catch (err) {
    console.log(err);
    res.send("Error updating complaint");
  }
});

module.exports = router;


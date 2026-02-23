const express = require("express");
const router = express.Router();
const { isLoggedIn, checkRole } = require("../middleware/authMiddleware");
const Complaint = require("../models/complaint.js");

const path = require("path");

// Student Dashboard - View own complaints
router.get("/dashboard", isLoggedIn, checkRole("student"), async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.session.user.id });

    res.sendFile(
      path.join(__dirname, "../../frontend/student-dashboard.html")
    );

  } catch (error) {
    console.log(error);
    res.send("Error loading dashboard");
  }
});


// Submit page
router.get("/submit", isLoggedIn, checkRole("student"), (req, res) => {
 res.render("submitComplaint");

});

// Submit complaint
router.post("/submit", isLoggedIn, checkRole("student"), async (req, res) => {
  try {
    const { roomNumber, description, category } = req.body;

    // Auto Priority Logic
    let priority = "Low";

    if (
      category === "Water & Sanitation" ||
      category === "Electricity" ||
      category === "Security"
    ) {
      priority = "High";
    } else if (
      category === "Internet" ||
      category === "Cleanliness"
    ) {
      priority = "Medium";
    }

    const newComplaint = new Complaint({
      roomNumber,
      description,
      category,
      priority,
      student: req.session.user.id,
    });

    await newComplaint.save();

    res.redirect("/student/dashboard");

  } catch (error) {
    console.log(error);
    res.send("Error submitting complaint");
  }
});

module.exports = router;

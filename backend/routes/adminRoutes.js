const express = require("express");
const router = express.Router();

const { isLoggedIn, checkRole } = require("../middleware/authMiddleware");
const Complaint = require("../models/complaint");

// Admin Dashboard
router.get("/dashboard", isLoggedIn, checkRole("admin"), async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: "Pending" });
    const inProgress = await Complaint.countDocuments({ status: "In Progress" });
    const resolved = await Complaint.countDocuments({ status: "Resolved" });

    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    res.render("admin/dashboard", {
      total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    categoryData: []
    });

  } catch (err) {
    console.log(err);
    res.send("Error loading admin dashboard");
  }
});

module.exports = router;

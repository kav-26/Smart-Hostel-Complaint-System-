const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: [
      "Electricity",
      "Water",
      "Security",
      "Internet",
      "Cleanliness"
    ],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    default: "Low"
  },
  status: {
    type: String,
    default: "Pending"
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Complaint", complaintSchema);


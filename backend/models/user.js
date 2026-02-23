const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["student", "authority", "admin"],
    required: true,
  },
});

module.exports = mongoose.model("User", userSchema);

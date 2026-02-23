const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user.js");

const router = express.Router();
const path = require("path");

// Register page
router.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/register.html"));
});


// Login page


router.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/login.html"));
});


// ================= REGISTER USER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const formattedEmail = email.toLowerCase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.send("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email:formattedEmail,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    // ❌ REMOVE AUTO LOGIN
    // ❌ DO NOT CREATE SESSION HERE

    // ✅ Redirect to login page after successful registration
    res.redirect("/login");

  } catch (error) {
    console.log(error);
    res.send("Registration error");
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const formattedEmail = email.toLowerCase();

    console.log("Entered Email:", email);
    console.log("Entered Password:", password);

    const user = await User.findOne({ email:formattedEmail });
    console.log("User Found:", user);

    if (!user) {
      return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return res.send("Incorrect password");
    }

    req.session.user = {
      id: user._id,
      role: user.role
    };

    if (user.role === "student") {
      return res.redirect("/student/dashboard");
    } else if (user.role === "authority") {
      return res.redirect("/authority/dashboard");
    } else {
      return res.redirect("/admin/dashboard");
    }

  } catch (error) {
    console.log(error);
    res.send("Login error");
  }
});



// ================= LOGOUT =================
router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

module.exports = router;


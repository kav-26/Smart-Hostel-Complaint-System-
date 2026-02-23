require("dotenv").config();
const express = require("express");
const session = require("express-session");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// ================= DATABASE =================
connectDB();

// ================= MIDDLEWARE =================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("frontend"));


app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);

// ================= VIEW ENGINE =================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ================= STATIC FILES =================
// If using frontend folder outside backend
app.use(express.static(path.join(__dirname, "..", "frontend")));

// If using public folder inside backend
app.use(express.static(path.join(__dirname, "public")));

// ================= ROUTES =================
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const authorityRoutes = require("./routes/authorityRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use("/", authRoutes);
app.use("/student", studentRoutes);
app.use("/authority", authorityRoutes);
app.use("/admin", adminRoutes);

// ================= DEFAULT ROUTE =================
app.get("/", (req, res) => {
  res.redirect("/login");
});

// ================= SERVER =================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
const cors = require("cors");

app.use(cors({
    origin: "http://127.0.0.1:5500",
    credentials: true
}));



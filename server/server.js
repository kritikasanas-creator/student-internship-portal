const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const path = require("path");

// ✅ ROUTES
const companyRoutes = require("./routes/companyRoutes");
const studentRoutes = require("./routes/studentRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const offerRoutes = require("./routes/offerRoutes");
const messageRoutes = require("./routes/messageRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// =========================
// ✅ CORS CONFIGURATION
// =========================
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:3000",
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// Enable CORS globally (this also handles preflight requests)
app.use(cors(corsOptions));

// =========================
// ✅ BODY PARSERS
// =========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =========================
// ✅ SESSION CONFIGURATION
// =========================
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hour
      httpOnly: true,
      sameSite: "lax", // works with CORS
      secure: false, // true if HTTPS
    },
  })
);

// =========================
// ✅ STATIC FOLDER FOR UPLOADS
// =========================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =========================
// ✅ ROUTES
// =========================
app.use("/api/company", require("./routes/companyRoutes"));
app.use("/api/student", studentRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/application", applicationRoutes);
app.use("/api/offer", offerRoutes);
app.use("/api/contact", require("./routes/messageRoutes"));
app.use("/api/admin", adminRoutes);

// =========================
// ✅ MONGODB CONNECTION
// =========================
mongoose
  .connect(
    "mongodb+srv://kritikasanas_db_user:12345@cluster0.lyvico2.mongodb.net/internship"
  )
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

mongoose.connection.on("connected", () => {
  console.log("📦 Connected to DB:", mongoose.connection.name);
});

// =========================
// ✅ ERROR HANDLER
// =========================
app.use((err, req, res, next) => {
  console.error("❌ Unexpected Server Error:", err);
  res.status(500).json({ message: "Unexpected server error" });
});

// =========================
// ✅ START SERVER
// =========================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
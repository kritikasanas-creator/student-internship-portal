const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadResume } = require("../controllers/resumeController");
const fs = require("fs");
const path = require("path"); // ✅ FIX

// ensure upload folder exists
const uploadDir = "uploads/resumes";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// configure multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // now works
  }
});

const upload = multer({ storage });

// POST /api/students/upload-resume/:id
router.post("/upload-resume/:id", upload.single("resume"), uploadResume);

module.exports = router;
const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/studentController");

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// =======================
// 📁 Multer Setup
// =======================
const uploadDir = "uploads/resumes";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// =======================
// Public routes
// =======================
router.post("/register", controller.register);
router.post("/login", controller.login);

// =======================
// Protected routes
// =======================
router.get("/profile", auth, controller.getProfile);
router.put("/update-profile", auth, controller.updateProfile);
router.post("/logout", auth, controller.logout);

// =======================
// ✅ Resume Routes (NEW)
// =======================

// Upload / Update Resume
router.post(
  "/upload-resume/:id",
  upload.single("resume"),
  controller.uploadResume
);

// Delete Resume
router.delete(
  "/delete-resume/:id",
  controller.deleteResume
);

module.exports = router;
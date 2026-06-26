const router = require("express").Router();
const controller = require("../controllers/companyController");
const auth = require("../middleware/auth");

// =========================
// ✅ PUBLIC ROUTES
// =========================

// Register company
router.post("/register", controller.register);

// Login company
router.post("/login", controller.login);

// Logout
router.post("/logout", controller.logout);

// =========================
// ✅ PROTECTED ROUTES
// =========================

// Get logged-in company profile
router.get("/profile", auth, controller.getProfile);

// Update company profile
router.put("/update-profile", auth, controller.updateProfile);
// ✅ ADD THIS LINE 👇
router.get("/dashboard-stats", auth, controller.getDashboardStats);


module.exports = router;
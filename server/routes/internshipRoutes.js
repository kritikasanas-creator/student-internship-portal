const router = require("express").Router();
const auth = require("../middleware/auth");
const internshipController = require("../controllers/internshipController");

// =========================
// ✅ CREATE
// =========================
router.post("/", auth, internshipController.createInternship);

// =========================
// ✅ READ
// =========================
router.get("/", internshipController.getAllInternships);
router.get("/company", auth, internshipController.getCompanyInternships);
router.get("/:id", internshipController.getInternshipById); // ✅ added

// =========================
// ✅ UPDATE
// =========================
router.put("/:id", auth, internshipController.updateInternship);

// =========================
// ✅ DELETE
// =========================
router.delete("/:id", auth, internshipController.deleteInternship);


module.exports = router;
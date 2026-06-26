const express = require("express");
const router = express.Router();
const applicationController = require("../controllers/applicationController");

// ======================
// Student routes
// ======================
router.post("/apply", applicationController.apply);
router.get("/student", applicationController.getStudentApplications);

// ======================
// Company routes
// ======================
router.get("/company", applicationController.getCompanyApplications);
router.put("/:id/status", applicationController.updateStatus);

// ======================
// Selected applications
// ======================
router.get("/selected", applicationController.getSelectedApplications);

module.exports = router;
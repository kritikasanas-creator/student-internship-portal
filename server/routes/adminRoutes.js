
const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

// GET routes
router.get("/students", adminController.getStudents);
router.get("/companies", adminController.getCompanies);
router.get("/internships", adminController.getInternships);
router.get("/applications", adminController.getApplications);
router.get("/messages", adminController.getMessages);


// existing GET routes
router.get("/messages", adminController.getMessages);

// DELETE routes
router.delete("/messages/:id", adminController.deleteMessage);
router.delete("/students/:id", adminController.deleteStudent);
router.delete("/companies/:id", adminController.deleteCompany);
router.delete("/internships/:id", adminController.deleteInternship);

module.exports = router;
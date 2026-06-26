const router = require("express").Router();
const controller = require("../controllers/offerController");

// Generate offer letter (company)
router.post("/generate", controller.generateOfferLetter);

// Get student offer letters
router.get("/student-offers", controller.getStudentOffers);

module.exports = router;
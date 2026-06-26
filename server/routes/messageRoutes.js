const router = require("express").Router();
const controller = require("../controllers/messageController");

// POST /api/contact
router.post("/", controller.sendMessage);

module.exports = router;
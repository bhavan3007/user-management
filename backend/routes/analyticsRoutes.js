const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const analyticsController = require("../controllers/analyticsController");

router.get("/analytics", verifyToken, analyticsController.getAnalytics);

module.exports = router;
const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");

router.get("/admin-dashboard", verifyToken, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  res.json({
    message: "Welcome Admin",
  });
});

router.get("/user-dashboard", verifyToken, (req, res) => {

  if (req.user.role !== "user") {
    return res.status(403).json({ message: "Access denied" });
  }

  res.json({
    message: "Welcome User",
  });
});

module.exports = router;
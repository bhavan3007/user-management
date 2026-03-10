const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");

router.post("/add-user", verifyToken, userController.addUser);
router.get("/users", verifyToken, userController.getUsers);
router.put("/update-user/:id", verifyToken, userController.updateUser);
router.delete("/delete-user/:id", verifyToken, userController.deleteUser);
router.get("/user-profile",verifyToken,userController.getUserProfile);
router.put("/update-user-address",verifyToken,userController.updateUserAddress);
router.put("/change-password",verifyToken,userController.changePassword);

module.exports = router;
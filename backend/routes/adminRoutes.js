const express=require("express");
const router=express.Router();
const verifyToken=require("../middleware/authMiddleware");
const adminController=require("../controllers/adminController");

router.get("/admin-profile",verifyToken,adminController.getAdminProfile);

router.put("/update-admin-profile",verifyToken,adminController.updateAdminProfile);

router.put("/change-password",verifyToken,adminController.changePassword);

module.exports=router;
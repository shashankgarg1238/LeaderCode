const express = require("express");
const { registerUser, loginUser, getProfile, updateProfile } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router(); 
// Create a router instance, which allows us to define routes for user-related operations.

router.post("/register", registerUser); 
// Define a POST route for user registration. When a request is made to /api/users/register, the registerUser controller function will handle it.
router.post("/login", loginUser);   

router.get("/profile", authMiddleware, getProfile);

router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
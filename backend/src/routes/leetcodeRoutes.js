const express = require("express");

const { syncLeetCodeProfile } = require("../controllers/leetcodeController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/sync", authMiddleware, syncLeetCodeProfile); // /api/leetcode + /sync called route mounting

module.exports = router;
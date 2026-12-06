const express = require("express");
const router = express.Router();
const {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal,
} = require("../controllers/goalController");
const authMiddleware = require("../middleware/authMiddleware");

// Require authentication for all goal endpoints
router.post("/", authMiddleware, createGoal);
router.get("/", authMiddleware, getGoals);
router.put("/:goalId", authMiddleware, updateGoal);
router.delete("/:goalId", authMiddleware, deleteGoal);

module.exports = router;

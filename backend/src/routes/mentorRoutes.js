const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  sendMessage,
  getHistory,
  getConversationById,
  deleteConversation,
} = require("../controllers/mentorController");

// Protect all Mentor AI routes with existing JWT authentication
router.use(authMiddleware);

router.post("/chat", sendMessage);
router.get("/history", getHistory);
router.get("/history/:id", getConversationById);
router.delete("/history/:id", deleteConversation);

module.exports = router;

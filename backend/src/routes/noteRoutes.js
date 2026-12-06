const express = require("express");
const router = express.Router();
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");
const authMiddleware = require("../middleware/authMiddleware");

// All note routes require authentication middleware
router.post("/", authMiddleware, createNote);
router.get("/", authMiddleware, getNotes);
router.put("/:noteId", authMiddleware, updateNote);
router.delete("/:noteId", authMiddleware, deleteNote);

module.exports = router;

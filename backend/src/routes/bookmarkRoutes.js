const express = require("express");
const router = express.Router();
const {
  addBookmark,
  getBookmarks,
  deleteBookmark,
} = require("../controllers/bookmarkController");
const authMiddleware = require("../middleware/authMiddleware");

// All bookmark routes require authentication
router.post("/", authMiddleware, addBookmark);
router.get("/", authMiddleware, getBookmarks);
router.delete("/:bookmarkId", authMiddleware, deleteBookmark);

module.exports = router;

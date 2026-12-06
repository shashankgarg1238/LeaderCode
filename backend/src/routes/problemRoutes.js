const express = require("express");
const router = express.Router();

const { bookmarkProblem } = require("../controllers/problemController");
const { getBookmarks } = require("../controllers/problemController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/bookmark", authMiddleware, bookmarkProblem);
router.get("/bookmarks", authMiddleware, getBookmarks);

module.exports = router;
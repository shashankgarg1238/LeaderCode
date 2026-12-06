const express = require("express");
const router = express.Router();
const {
  createRevision,
  getRevisions,
  updateRevision,
  deleteRevision,
} = require("../controllers/revisionController");
const authMiddleware = require("../middleware/authMiddleware");

// Require authentication for all revision endpoints
router.post("/", authMiddleware, createRevision);
router.get("/", authMiddleware, getRevisions);
router.put("/:revisionId", authMiddleware, updateRevision);
router.delete("/:revisionId", authMiddleware, deleteRevision);

module.exports = router;

const Bookmark = require("../models/Bookmark");

// =========================================================
// 1. Add a Bookmark
// =========================================================
const addBookmark = async (req, res) => {
  try {
    const { problemId, title, difficulty, url } = req.body;

    // Validation
    if (!problemId || !title) {
      return res.status(400).json({
        success: false,
        message: "Problem ID and title are required.",
      });
    }

    // Check if problem is already bookmarked by user
    const existing = await Bookmark.findOne({
      user: req.user._id,
      problemId,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Problem is already bookmarked.",
      });
    }

    // Save new bookmark
    const newBookmark = await Bookmark.create({
      user: req.user._id,
      problemId,
      title,
      difficulty: difficulty || "Easy",
      url: url || "",
    });

    return res.status(201).json({
      success: true,
      message: "Bookmark added successfully",
      bookmark: newBookmark,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 2. Get All Bookmarks for logged-in user
// =========================================================
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      bookmarks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 3. Delete a Bookmark
// =========================================================
const deleteBookmark = async (req, res) => {
  try {
    const { bookmarkId } = req.params;

    const deleted = await Bookmark.findOneAndDelete({
      _id: bookmarkId,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bookmark deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addBookmark,
  getBookmarks,
  deleteBookmark,
};

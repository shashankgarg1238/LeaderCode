const mongoose = require("mongoose");

// Schema definition for Bookmarked Problems
// Allows users to save important LeetCode problems for easy access later.
const bookmarkSchema = new mongoose.Schema(
  {
    // Reference to the logged-in User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // LeetCode Problem ID or Slug (e.g., "1" or "two-sum")
    problemId: {
      type: String,
      required: true,
      trim: true,
    },

    // Title of the problem (e.g., "Two Sum")
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Difficulty level: Easy, Medium, or Hard
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },

    // URL link to the problem on LeetCode
    url: {
      type: String,
      default: "",
    },
  },
  {
    // Automatically manage createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export Bookmark model
const Bookmark = mongoose.model("Bookmark", bookmarkSchema);
module.exports = Bookmark;

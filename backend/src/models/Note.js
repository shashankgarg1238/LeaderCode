const mongoose = require("mongoose");

// Schema definition for Notes
// Each note belongs to a logged-in user and contains problem notes or study details.
const noteSchema = new mongoose.Schema(
  {
    // Reference to the User who owns this note
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Title of the note (e.g., "Two Sum Approach Notes")
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Detailed content of the note
    content: {
      type: String,
      required: true,
    },

    // Tags for organizing notes (e.g., ["Arrays", "Hash Map"])
    tags: {
      type: [String],
      default: [],
    },

    // Optional link to the LeetCode problem or document
    problemUrl: {
      type: String,
      default: "",
    },
  },
  {
    // Automatically manage createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export Note model
const Note = mongoose.model("Note", noteSchema);
module.exports = Note;

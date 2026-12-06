const mongoose = require("mongoose");

// Schema definition for Revision Planner items
// Helps users schedule revision dates for previously solved problems.
const revisionSchema = new mongoose.Schema(
  {
    // Reference to the logged-in User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Title of the problem to revise (e.g., "3Sum")
    problemTitle: {
      type: String,
      required: true,
      trim: true,
    },

    // Problem URL link
    problemUrl: {
      type: String,
      default: "",
    },

    // Difficulty level (Easy, Medium, Hard)
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },

    // Date when this problem should be revised
    scheduledDate: {
      type: Date,
      required: true,
    },

    // Whether revision is completed or pending
    isCompleted: {
      type: Boolean,
      default: false,
    },

    // Revision notes or key takeaways
    notes: {
      type: String,
      default: "",
    },
  },
  {
    // Automatically manage createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export Revision model
const Revision = mongoose.model("Revision", revisionSchema);
module.exports = Revision;

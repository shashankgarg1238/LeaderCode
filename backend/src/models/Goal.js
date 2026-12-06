const mongoose = require("mongoose");

// Schema definition for Daily & Weekly Goals
// Helps users track target problem counts and stay consistent.
const goalSchema = new mongoose.Schema(
  {
    // Reference to the logged-in User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Title of the goal (e.g., "Solve 5 Medium Graph Problems")
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Target number of problems to solve
    targetCount: {
      type: Number,
      required: true,
      default: 1,
    },

    // Current number of problems completed
    completedCount: {
      type: Number,
      default: 0,
    },

    // Deadline date for completing the goal
    deadline: {
      type: Date,
      default: null,
    },

    // Goal status: Pending, In Progress, or Completed
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
  },
  {
    // Automatically manage createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export Goal model
const Goal = mongoose.model("Goal", goalSchema);
module.exports = Goal;

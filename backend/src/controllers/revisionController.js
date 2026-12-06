const Revision = require("../models/Revision");

// =========================================================
// 1. Create a Revision Plan
// =========================================================
const createRevision = async (req, res) => {
  try {
    const { problemTitle, problemUrl, difficulty, scheduledDate, notes } = req.body;

    if (!problemTitle || !scheduledDate) {
      return res.status(400).json({
        success: false,
        message: "Problem title and scheduled date are required.",
      });
    }

    const newRevision = await Revision.create({
      user: req.user._id,
      problemTitle,
      problemUrl: problemUrl || "",
      difficulty: difficulty || "Medium",
      scheduledDate,
      notes: notes || "",
      isCompleted: false,
    });

    return res.status(201).json({
      success: true,
      message: "Revision scheduled successfully",
      revision: newRevision,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 2. Get all Revisions for logged-in user
// =========================================================
const getRevisions = async (req, res) => {
  try {
    const revisions = await Revision.find({ user: req.user._id }).sort({ scheduledDate: 1 });

    return res.status(200).json({
      success: true,
      revisions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 3. Update Revision Status or Details
// =========================================================
const updateRevision = async (req, res) => {
  try {
    const { revisionId } = req.params;
    const { problemTitle, problemUrl, difficulty, scheduledDate, isCompleted, notes } = req.body;

    const revision = await Revision.findOne({ _id: revisionId, user: req.user._id });

    if (!revision) {
      return res.status(404).json({
        success: false,
        message: "Revision not found or unauthorized",
      });
    }

    if (problemTitle) revision.problemTitle = problemTitle;
    if (problemUrl !== undefined) revision.problemUrl = problemUrl;
    if (difficulty) revision.difficulty = difficulty;
    if (scheduledDate) revision.scheduledDate = scheduledDate;
    if (isCompleted !== undefined) revision.isCompleted = isCompleted;
    if (notes !== undefined) revision.notes = notes;

    await revision.save();

    return res.status(200).json({
      success: true,
      message: "Revision updated successfully",
      revision,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 4. Delete a Revision
// =========================================================
const deleteRevision = async (req, res) => {
  try {
    const { revisionId } = req.params;

    const deleted = await Revision.findOneAndDelete({
      _id: revisionId,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Revision not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Revision deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRevision,
  getRevisions,
  updateRevision,
  deleteRevision,
};

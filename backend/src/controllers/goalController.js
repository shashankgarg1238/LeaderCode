const Goal = require("../models/Goal");

// =========================================================
// 1. Create a new Goal
// =========================================================
const createGoal = async (req, res) => {
  try {
    const { title, targetCount, deadline } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Goal title is required.",
      });
    }

    const newGoal = await Goal.create({
      user: req.user._id,
      title,
      targetCount: targetCount || 1,
      completedCount: 0,
      deadline: deadline || null,
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Goal created successfully",
      goal: newGoal,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 2. Get all Goals for logged-in user
// =========================================================
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      goals,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 3. Update Goal Progress / Status
// =========================================================
const updateGoal = async (req, res) => {
  try {
    const { goalId } = req.params;
    const { completedCount, title, targetCount, status } = req.body;

    const goal = await Goal.findOne({ _id: goalId, user: req.user._id });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found or unauthorized",
      });
    }

    if (title) goal.title = title;
    if (targetCount !== undefined) goal.targetCount = targetCount;
    if (completedCount !== undefined) goal.completedCount = completedCount;
    if (status) goal.status = status;

    // Automatically complete status if completedCount >= targetCount
    if (goal.completedCount >= goal.targetCount) {
      goal.status = "Completed";
    }

    await goal.save();

    return res.status(200).json({
      success: true,
      message: "Goal updated successfully",
      goal,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 4. Delete a Goal
// =========================================================
const deleteGoal = async (req, res) => {
  try {
    const { goalId } = req.params;

    const deleted = await Goal.findOneAndDelete({
      _id: goalId,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Goal not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Goal deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal,
};

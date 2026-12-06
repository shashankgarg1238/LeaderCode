const User = require("../models/User");
const { fetchLeetCodeProfile } = require("../services/leetcodeService");

// =========================================================
// Sync LeetCode Profile Statistics
// =========================================================
const syncLeetCodeProfile = async (req, res) => {
  try {
    // Get logged-in user from request
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Ensure user has set a LeetCode username
    if (!user.leetcodeUsername) {
      return res.status(400).json({
        success: false,
        message: "Please set your LeetCode username in Profile settings first.",
      });
    }

    // Fetch live LeetCode stats via GraphQL service
    const leetcodeData = await fetchLeetCodeProfile(user.leetcodeUsername);

    if (!leetcodeData) {
      return res.status(404).json({
        success: false,
        message: `LeetCode user '${user.leetcodeUsername}' not found on LeetCode.`,
      });
    }

    // Extract stats from response
    const submissions = leetcodeData.submitStats?.acSubmissionNum || [];

    user.leetcodeStats = {
      ranking: leetcodeData.profile?.ranking || 0,
      reputation: leetcodeData.profile?.reputation || 0,
      avatar: leetcodeData.profile?.userAvatar || "",
      totalSolved: submissions.find((item) => item.difficulty === "All")?.count || 0,
      easySolved: submissions.find((item) => item.difficulty === "Easy")?.count || 0,
      mediumSolved: submissions.find((item) => item.difficulty === "Medium")?.count || 0,
      hardSolved: submissions.find((item) => item.difficulty === "Hard")?.count || 0,
    };

    // Save updated user stats
    await user.save();

    return res.status(200).json({
      success: true,
      message: "LeetCode profile synced successfully",
      leetcodeStats: user.leetcodeStats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to sync LeetCode profile",
    });
  }
};

module.exports = {
  syncLeetCodeProfile,
};
const User = require("../models/User");

// =============================================
// Add Bookmark
// =============================================
const bookmarkProblem = async (req, res) => {
    try {
        // Get data sent by the client
        const { problemId, title, difficulty } = req.body;

        // Validate request body
        if (!problemId || !title || !difficulty) {
            return res.status(400).json({
                message: "Problem ID, title and difficulty are required",
            });
        }

        // Find logged-in user
        const user = await User.findById(req.user.id);

        // Check if user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // For old users who don't have bookmarks field
        if (!user.bookmarks) {
            user.bookmarks = [];
        }

        // Check duplicate bookmark
        const existingBookmark = user.bookmarks.find(
            (bookmark) => bookmark.problemId === problemId
        );

        if (existingBookmark) {
            return res.status(400).json({
                message: "Problem already bookmarked",
            });
        }

        // Add bookmark
        user.bookmarks.push({
            problemId,
            title,
            difficulty,
        });

        // Save changes
        await user.save();

        // Success response
        return res.status(201).json({
            message: "Bookmark added successfully",
            bookmarks: user.bookmarks,
        });

    } catch (error) {
        console.error("Bookmark Error:", error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

// =============================================
// Get All Bookmarks
// =============================================
const getBookmarks = async (req, res) => {
    try {

        // Find logged-in user
        const user = await User.findById(req.user.id);

        // Check if user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Return bookmarks
        return res.status(200).json({
            bookmarks: user.bookmarks,
        });

    } catch (error) {
        console.error("Get Bookmarks Error:", error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

const deleteBookmark = async (req, res) => {
    try {

    } catch (error) {
        console.error("Delete Bookmark Error:", error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    bookmarkProblem,
    getBookmarks,
    deleteBookmark,
};
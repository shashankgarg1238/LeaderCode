const express = require("express");
const cors = require("cors");

// Import Route Handlers
const userRoutes = require("./routes/userRoutes");
const leetcodeRoutes = require("./routes/leetcodeRoutes");
const noteRoutes = require("./routes/noteRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");
const goalRoutes = require("./routes/goalRoutes");
const revisionRoutes = require("./routes/revisionRoutes");
const mentorRoutes = require("./routes/mentorRoutes");

const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests from React frontend
app.use(express.json({ limit: "1mb" })); // Middleware to parse incoming JSON requests with safe size limit

// API Routes Mounting
app.use("/api/users", userRoutes);
app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/revisions", revisionRoutes);
app.use("/api/mentor", mentorRoutes);

// Health Check Route
app.get("/", (req, res) => {
  res.send("Welcome to LeaderCode Backend API!");
});

module.exports = app;

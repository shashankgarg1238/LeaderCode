const Note = require("../models/Note");

// =========================================================
// 1. Create a new Note
// =========================================================
const createNote = async (req, res) => {
  try {
    const { title, content, tags, problemUrl } = req.body;

    // Validation: Title and content are required
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required.",
      });
    }

    // Create note associated with logged-in user
    const newNote = await Note.create({
      user: req.user._id,
      title,
      content,
      tags: tags || [],
      problemUrl: problemUrl || "",
    });

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      note: newNote,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 2. Get all Notes for logged-in user
// =========================================================
const getNotes = async (req, res) => {
  try {
    // Fetch notes belonging only to the authenticated user, sorted newest first
    const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 3. Update an existing Note
// =========================================================
const updateNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const { title, content, tags, problemUrl } = req.body;

    // Find note by ID and check ownership
    const note = await Note.findOne({ _id: noteId, user: req.user._id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found or unauthorized",
      });
    }

    // Update fields if provided
    if (title) note.title = title;
    if (content) note.content = content;
    if (tags !== undefined) note.tags = tags;
    if (problemUrl !== undefined) note.problemUrl = problemUrl;

    await note.save();

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// 4. Delete a Note
// =========================================================
const deleteNote = async (req, res) => {
  try {
    const { noteId } = req.params;

    // Find note by ID and user ID and delete it
    const note = await Note.findOneAndDelete({ _id: noteId, user: req.user._id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
};

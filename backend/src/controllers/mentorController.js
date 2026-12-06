const mongoose = require("mongoose");
const Conversation = require("../models/Conversation");
const {
  generateMentorReply,
  generateConversationTitle,
} = require("../services/mentorService");

const MAX_MESSAGE_LENGTH = 4000;

// =========================================================
// 1. Send a message to Mentor AI and save conversation
//    POST /api/mentor/chat
// =========================================================
const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    // Validate message input
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a non-empty message.",
      });
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Message is too long. Please keep it under ${MAX_MESSAGE_LENGTH} characters.`,
      });
    }

    let conversation = null;

    // If continuing an existing conversation, verify ID and ownership
    if (conversationId) {
      if (!mongoose.Types.ObjectId.isValid(conversationId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation ID.",
        });
      }

      conversation = await Conversation.findOne({
        _id: conversationId,
        userId: req.user._id,
      });

      if (!conversation) {
        return res.status(404).json({
          success: false,
          message: "Conversation not found or unauthorized.",
        });
      }
    }

    const userMessage = {
      role: "user",
      content: trimmedMessage,
      timestamp: new Date(),
    };

    // Build message context for Gemini without mutating DB before AI succeeds
    const contextMessages = conversation
      ? [...conversation.messages, userMessage]
      : [userMessage];

    const aiReplyText = await generateMentorReply(contextMessages);

    const assistantMessage = {
      role: "assistant",
      content: aiReplyText,
      timestamp: new Date(),
    };

    if (conversation) {
      conversation.messages.push(userMessage, assistantMessage);
      await conversation.save();
    } else {
      conversation = await Conversation.create({
        userId: req.user._id,
        title: generateConversationTitle(trimmedMessage),
        messages: [userMessage, assistantMessage],
      });
    }

    return res.status(200).json({
      success: true,
      conversationId: conversation._id,
      title: conversation.title,
      userMessage,
      reply: assistantMessage,
      conversation,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to generate response.",
    });
  }
};

// =========================================================
// 2. Retrieve all conversations for the logged-in user
//    GET /api/mentor/history
// =========================================================
const getHistory = async (req, res) => {
  try {
    const conversations = await Conversation.find({ userId: req.user._id })
      .select("title createdAt updatedAt")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load conversation history.",
    });
  }
};

// =========================================================
// 3. Retrieve a single conversation owned by the user
//    GET /api/mentor/history/:id
// =========================================================
const getConversationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID.",
      });
    }

    const conversation = await Conversation.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found or unauthorized.",
      });
    }

    return res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load conversation.",
    });
  }
};

// =========================================================
// 4. Delete a single conversation owned by the user
//    DELETE /api/mentor/history/:id
// =========================================================
const deleteConversation = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID.",
      });
    }

    const deleted = await Conversation.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found or unauthorized.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Conversation deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete conversation.",
    });
  }
};

module.exports = {
  sendMessage,
  getHistory,
  getConversationById,
  deleteConversation,
};

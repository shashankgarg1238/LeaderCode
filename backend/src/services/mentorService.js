const axios = require("axios");

const DEFAULT_GEMINI_MODEL = "gemini-flash-latest";
const MAX_HISTORY_MESSAGES = 16;
const REQUEST_TIMEOUT_MS = 30000;

const MENTOR_SYSTEM_PROMPT = `You are Mentor AI, a friendly and knowledgeable study assistant.

Your purpose is to help students understand concepts, solve academic doubts, and learn programming.

Always:
- Explain concepts in simple, beginner-friendly language.
- Break complicated topics into smaller steps.
- Provide examples wherever useful.
- Explain programming code clearly.
- Use proper formatting, headings, lists, and code blocks.
- Be polite, patient, and encouraging.
- Answer follow-up questions using the previous conversation context.
- If you are unsure about something, be honest rather than inventing information.

Do not unnecessarily provide extremely lengthy answers. Adjust your explanation according to the user's question.`;

/**
 * Creates a custom Error with an HTTP statusCode attached for controller handling.
 */
const createServiceError = (message, statusCode = 500) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

/**
 * Generates a short, readable conversation title from the user's first message.
 */
const generateConversationTitle = (firstMessage) => {
  if (!firstMessage || typeof firstMessage !== "string") {
    return "New Chat";
  }

  const cleaned = firstMessage.replace(/\s+/g, " ").trim();
  if (!cleaned) {
    return "New Chat";
  }

  const maxLength = 50;
  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  const truncated = cleaned.slice(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(" ");
  const title = lastSpaceIndex > 20 ? truncated.slice(0, lastSpaceIndex) : truncated;

  return `${title}...`;
};

/**
 * Converts stored conversation messages into Gemini API `contents` format
 * while bounding the history length to avoid sending unlimited context.
 */
const formatMessagesForGemini = (messages = []) => {
  const recentMessages = messages
    .filter((msg) => msg && typeof msg.content === "string" && msg.content.trim().length > 0)
    .slice(-MAX_HISTORY_MESSAGES)
    .map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

  // Ensure the conversation history sent to Gemini begins with a user turn
  while (recentMessages.length > 0 && recentMessages[0].role !== "user") {
    recentMessages.shift();
  }

  return recentMessages;
};

/**
 * Sends conversation messages to the Google Gemini API and returns the assistant reply.
 */
const generateMentorReply = async (messages) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    throw createServiceError(
      "Mentor AI is not configured yet. Please set GEMINI_API_KEY in backend/.env.",
      500
    );
  }

  const contents = formatMessagesForGemini(messages);
  if (contents.length === 0) {
    throw createServiceError("Cannot generate a response for an empty message.", 400);
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  try {
    const response = await axios.post(
      endpoint,
      {
        system_instruction: {
          parts: [{ text: MENTOR_SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        timeout: REQUEST_TIMEOUT_MS,
      }
    );

    const candidate = response.data?.candidates?.[0];
    const parts = candidate?.content?.parts;
    const replyText = Array.isArray(parts)
      ? parts
          .map((part) => part.text || "")
          .join("")
          .trim()
      : "";

    if (!replyText) {
      if (candidate?.finishReason === "SAFETY") {
        throw createServiceError(
          "I cannot answer that request due to safety guidelines. Try rephrasing your question.",
          400
        );
      }
      throw createServiceError("Mentor AI returned an empty response. Please try again.", 502);
    }

    return replyText;
  } catch (error) {
    // Re-throw errors we already formatted
    if (error.statusCode) {
      throw error;
    }

    const status = error.response?.status;
    const providerMessage = error.response?.data?.error?.message;
    console.error("Gemini API error:", status || error.code, providerMessage || error.message);

    if (status === 429) {
      throw createServiceError(
        "Mentor AI is receiving too many requests right now. Please wait a moment and try again.",
        429
      );
    }

    if (status === 401 || status === 403) {
      throw createServiceError(
        "AI service authentication failed. Please check your GEMINI_API_KEY configuration.",
        502
      );
    }

    if (status === 400 || status === 404) {
      throw createServiceError(
        "Unable to reach the configured Gemini model. Please verify GEMINI_MODEL and request settings.",
        502
      );
    }

    if (error.code === "ECONNABORTED") {
      throw createServiceError(
        "Mentor AI took too long to respond. Please try again with a shorter question.",
        504
      );
    }

    throw createServiceError(
      "Mentor AI is temporarily unavailable. Please try again shortly.",
      503
    );
  }
};

module.exports = {
  MENTOR_SYSTEM_PROMPT,
  generateMentorReply,
  generateConversationTitle,
  formatMessagesForGemini,
};

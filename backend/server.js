
const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

 
// 1. Middleware
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  })
);

app.use(express.json());
 
// 2. Ollama Configuration
 
const OLLAMA_BASE_URL =
  process.env.OLLAMA_BASE_URL ||
  "http://localhost:11434/api";

const OLLAMA_MODEL =
  process.env.OLLAMA_MODEL || "llama3.2";

const ollamaHeaders = {};

if (process.env.OLLAMA_API_KEY) {
  ollamaHeaders.Authorization =
    `Bearer ${process.env.OLLAMA_API_KEY}`;
}

// ==================================
// 3. Health Check API
// ==================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Ollama Chatbot Backend is running!",
  });
});

// ==================================
// 4. Chat API
// ==================================

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    // Validate messages
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Messages are required",
      });
    }

    // Validate message structure
    const validMessages = messages.every(
      (message) =>
        message &&
        ["user", "assistant", "system"].includes(message.role) &&
        typeof message.content === "string"
    );

    if (!validMessages) {
      return res.status(400).json({
        success: false,
        error: "Invalid message format",
      });
    }

    // Send request to Ollama
    const response = await axios.post(
      `${OLLAMA_BASE_URL}/chat`,
      {
        model: OLLAMA_MODEL,
        messages: messages,
        stream: false,
      },
      {
        headers: ollamaHeaders,
        timeout: 120000,
      }
    );

    // Return AI response
    const reply = response.data?.message?.content;

    if (typeof reply !== "string") {
      throw new Error("Invalid response from Ollama");
    }

    res.status(200).json({
      success: true,
      reply: reply,
    });

  } catch (error) {
    console.error(
      "Ollama Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      error: "Failed to generate AI response",
    });
  }
});

// ==================================
// 5. Start Server
// ==================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

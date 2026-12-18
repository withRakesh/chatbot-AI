
const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Ollama configuration
const OLLAMA_BASE_URL =
  process.env.OLLAMA_BASE_URL || "http://localhost:11434/api";

const OLLAMA_MODEL =
  process.env.OLLAMA_MODEL || "llama3.2";

const ollamaHeaders = {};

if (process.env.OLLAMA_API_KEY) {
  ollamaHeaders.Authorization =
    `Bearer ${process.env.OLLAMA_API_KEY}`;
}

// Test API
app.get("/", (req, res) => {
  res.send("Ollama Chatbot Backend is running!");
});

// Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required",
      });
    }

    const response = await axios.post(
      `${OLLAMA_BASE_URL}/chat`,
      {
        model: OLLAMA_MODEL,
        messages: messages,
        stream: false,
      },
      {
        headers: ollamaHeaders,
      }
    );

    res.json({
      reply: response.data.message.content,
    });

  } catch (error) {
    console.error("Ollama Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to generate AI response",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

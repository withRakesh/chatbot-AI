const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// 1. Middleware
const clean = (url) => url?.trim().replace(/\/+$/, "");

const allowedOrigins = [
  "http://localhost:5173",
  clean(process.env.FRONTEND_URL),
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin) ||
        allowedOrigins.includes(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);
app.use(express.json());

// 2. Ollama configuration
const OLLAMA_BASE_URL = clean(process.env.OLLAMA_BASE_URL) || "http://localhost:11434/api";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2";

const ollamaHeaders = {};
if (process.env.OLLAMA_API_KEY) {
  ollamaHeaders.Authorization = `Bearer ${process.env.OLLAMA_API_KEY}`;
}

// 3. Health check
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Ollama Chatbot Backend is running!" });
});

// 4. Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ success: false, error: "Messages are required" });
    }

    const validMessages = messages.every(
      (m) => m && ["user", "assistant", "system"].includes(m.role) && typeof m.content === "string"
    );
    if (!validMessages) {
      return res.status(400).json({ success: false, error: "Invalid message format" });
    }

    const response = await axios.post(
      `${OLLAMA_BASE_URL}/chat`,
      { model: OLLAMA_MODEL, messages, stream: false },
      { headers: ollamaHeaders, timeout: 120000 }
    );

    const reply = response.data?.message?.content;
    if (typeof reply !== "string") {
      throw new Error("Invalid response from Ollama");
    }

    res.status(200).json({ success: true, reply });
  } catch (error) {
    console.error("Ollama Error:", error.code, error.response?.status, error.response?.data || error.message);

    // Tell the user what actually failed
    let message = "Failed to generate AI response.";
    if (error.code === "ECONNREFUSED" || error.code === "ENOTFOUND") {
      message = `The server can't reach Ollama at ${OLLAMA_BASE_URL}. Make sure Ollama is running and OLLAMA_BASE_URL is correct.`;
    } else if (error.response?.status === 404) {
      message = `Model "${OLLAMA_MODEL}" was not found. Run: ollama pull ${OLLAMA_MODEL}`;
    } else if (error.response?.status === 401 || error.response?.status === 403) {
      message = "Ollama rejected the request. Check OLLAMA_API_KEY.";
    } else if (error.code === "ECONNABORTED") {
      message = "The model took too long to respond. Try a shorter message.";
    }

    res.status(500).json({ success: false, error: message });
  }
});

// 5. Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));

const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Ollama Chatbot Backend is running!");
});

 
const OLLAMA_BASE_URL =
  process.env.OLLAMA_BASE_URL || "http://localhost:11434/api";

const OLLAMA_MODEL =
  process.env.OLLAMA_MODEL || "llama3.2";

const ollamaHeaders = {};

if (process.env.OLLAMA_API_KEY) {
  ollamaHeaders.Authorization =
    `Bearer ${process.env.OLLAMA_API_KEY}`;
}

// Inside your existing /api/chat route:
const response = await axios.post(
  `${OLLAMA_BASE_URL}/chat`,
  {
    model: OLLAMA_MODEL,
    messages: messages,
    stream: false
  },
  {
    headers: ollamaHeaders
  }
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
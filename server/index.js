// index.js - Servidor Express del Chatbot
const express = require("express");
const cors = require("cors");
const { getResponse } = require("./responses");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Chatbot ICA API corriendo 🤖" });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string" || message.trim() === "") {
    return res.status(400).json({ error: "El mensaje no puede estar vacío." });
  }

  if (message.length > 500) {
    return res.status(400).json({ error: "El mensaje es demasiado largo (máx 500 caracteres)." });
  }

  const response = getResponse(message.trim());

  setTimeout(() => {
    res.json({
      reply: response,
      timestamp: new Date().toISOString()
    });
  }, 400);
});

app.get("/api/suggestions", (req, res) => {
  res.json({
    suggestions: [
      "¿Qué actores están involucrados?",
      "¿Qué es un predio?",
      "¿Qué es un lote?",
      "¿Qué es un lugar de producción?",
      "¿Qué son las inspecciones fitosanitarias?"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🤖 Chatbot ICA server corriendo en http://localhost:${PORT}`);
});
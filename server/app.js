const errorHandler = require("./middleware/errorHandler");
const requireDatabase = require("./middleware/requireDatabase");

const express = require("express");
const cors = require("cors");

const todoRoutes = require("./routes/todo");
const noteRoutes = require("./routes/notes");

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  }),
);

app.use(express.json());

// Health check
app.get("/api/ping", (_req, res) => {
  res.status(200).json({ message: "pong" });
});

// Routes
app.use("/api/todos", requireDatabase, todoRoutes);
app.use("/api/notes", requireDatabase, noteRoutes);

// Error handling
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

module.exports = app;

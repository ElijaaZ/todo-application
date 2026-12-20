const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const express = require("express");
const cors = require("cors");

const todoRoutes = require("./routes/todo");
const noteRoutes = require("./routes/notes");

const app = express();

const allowedOrigins = [
  "https://eliastodoapp.vercel.app",
  "http://localhost:3000",
];

// Middleware
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(express.json());

// Health check
app.get("/api/ping", (_req, res) => {
  res.status(200).json({ message: "pong" });
});

// Routes
app.use("/api/todos", todoRoutes);
app.use("/api/notes", noteRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;

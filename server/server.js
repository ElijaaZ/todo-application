// server.js eller app.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: "./.env" });

console.log("Server is starting...");

// express
const app = express();

const allowedOrigins = [
  "https://eliastodoapp.vercel.app",
  "http://localhost:3000",
];

// cors
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
); // Gör att din frontend kan kommunicera med din backend

// Middleware
app.use(express.json()); // Hanterar JSON-body i POST-begäran

app.get("/api/ping", (_req, res) => {
  res.status(200).json({ message: "pong" });
});

// import routes
const todoRoutes = require("./routes/todo");
const noteRoutes = require("./routes/notes");

// Routes
app.use("/api", todoRoutes);
app.use("/api", noteRoutes);

// db connection
const port = process.env.PORT || 8000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("**DB CONNECTED**");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("DB CONNECTION ERR =>", error);
    process.exit(1);
  }
}

startServer();

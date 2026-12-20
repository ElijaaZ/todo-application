const connectDB = require("../config/db");
const AppError = require("../utils/AppError");

const requireDatabase = async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);

    next(new AppError("Database unavailable", 503));
  }
};

module.exports = requireDatabase;

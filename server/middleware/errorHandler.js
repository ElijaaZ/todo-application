const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode || error.status || 500;
  let message = error.message;

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Invalid data";
  }

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid field value";
  }

  if (statusCode >= 500) {
    console.error(error);
    message = "Internal server error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;

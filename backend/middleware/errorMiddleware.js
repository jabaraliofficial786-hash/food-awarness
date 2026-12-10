const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  let statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
  let message = err.message || "Server error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid value or id";
  } else if (err.name === "MulterError" || /^Only \./.test(message)) {
    statusCode = 400; // bad file upload (too big / wrong type)
  } else if (err.code === 11000) {
    statusCode = 400;
    message = "This record already exists";
  }

  res.status(statusCode).json({ message });
};

module.exports = { notFound, errorHandler };

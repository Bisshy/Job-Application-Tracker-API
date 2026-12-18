class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    if (statusCode >= 400 && statusCode <= 499) {
      this.status = "fail";
    } else {
      this.status = "error";
    }
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }
  console.error(err);
  res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}

export { errorHandler, AppError };

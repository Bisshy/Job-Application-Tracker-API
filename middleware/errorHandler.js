import mongoose from "mongoose";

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

const handleCastErrorDb = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

const handleValidationDb = (err) => {
  const errors = Object.values(err.errors || {}).map((el) => el.message);
  const message = errors.length
    ? `Invalid input data.${errors.join(" . ")}`
    : `Invalid input data`;
  return new AppError(message, 400);
};

const handleDuplicateFieldDB = (err) => {
  const entries = Object.entries(err.keyValue || {});
  const details = entries.map(([field, _value]) => `${field}:`).join(", ");
  const message = details
    ? `Duplicate field value (${details}). Please use another value`
    : `Duplicate field. Please use another value`;
  return new AppError(message, 409);
};

function errorHandler(err, req, res, next) {
  if (err?.name === "CastError" || err instanceof mongoose.Error.CastError) {
    err = handleCastErrorDb(err);
  } else if (
    err?.name === "ValidationError" ||
    err instanceof mongoose.Error.ValidationError
  ) {
    err = handleValidationDb(err);
  } else if (err?.code === 11000 && err?.cause?.code === 11000) {
    const duplicateError = err?.code === 11000 ? err : err.cause;
    err = handleDuplicateFieldDB(duplicateError);
  }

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

import { ZodError } from "zod";

export const errorHandler = (err, req, res, next) => {
  // 1. JSON parsing syntax errors
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON format. Please check your request body.",
    });
  }

  // 2. Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation Error",
      errors: err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
  }

  // db errors//
  if (err.code === "23502") {
    return res.status(400).json({
      message: `Database Validation Error: The column '${err.column}' cannot be null.`
    });
  }

  // unhandled errors//
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error"
  });
};



import type { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // যদি headers আগেই পাঠানো হয়ে যায়, তাহলে আবার response দিও না
  if (res.headersSent) {
    return next(err);
  }

  const statusCode =
    err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;

  const responseError: {
    status: string;
    message: string;
    errors?: any;
  } = {
    status: "error",
    message: "",
    errors: err,
  };

  // 🧩 Zod Error Check
  if (err.name === "ZodError") {
    try {
      const parsedErrors = JSON.parse(err.message).map((error: any) => ({
        path: error.path[0],
        message: error.message,
      }));

      responseError.message = "Validation Error";
      responseError.errors = parsedErrors;
    } catch (parseError) {
      responseError.message = "Invalid Zod Error Format";
    }
  } else {
    // Generic error message
    responseError.message =
      err.message || "Something went wrong on the server!";
  }

  res.status(statusCode).json(responseError);
};

import { Request, Response, NextFunction } from "express";
import { isHttpError } from "http-errors";
export class CustomError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, CustomError.prototype);
  }
}
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode: number;
  let message: string;

  if (isHttpError(err)) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof CustomError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.name === "EntityNotFoundError") {
    statusCode = 404;
    message = "The requested gem was not found.";
  } else {
    statusCode = 500;
    message = "An unexpected error occurred.";
  }

  // L
  console.error(err);

  // Send the error response to the client
  res.status(statusCode).json({
    success: false,
    message: message,
  });
};

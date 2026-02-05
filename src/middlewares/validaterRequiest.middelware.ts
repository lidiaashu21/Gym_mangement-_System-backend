import { Request, Response, NextFunction } from "express";
import { AnyObjectSchema } from "yup";

/**
 * Creates a middleware function to validate an incoming request.
 * @param schema A yup schema to validate the request data against.
 */
export const validator =
  (schema: AnyObjectSchema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate the request body against the provided schema
      await schema.validate(req.body, { abortEarly: false });
      // If validation passes, move to the next middleware or route handler
      next();
    } catch (err: any) {
      // If validation fails, capture the error
      const errors = err.inner.map((e: any) => ({
        path: e.path,
        message: e.message,
      }));
      // Send a 400 Bad Request response with the validation errors
      res.status(400).json({
        success: false,
        message: "Validation  failed",
        errors,
      });
    }
  };

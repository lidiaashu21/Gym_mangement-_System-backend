"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validator = void 0;
/**
 * Creates a middleware function to validate an incoming request.
 * @param schema A yup schema to validate the request data against.
 */
const validator = (schema) => async (req, res, next) => {
    try {
        // Validate the request body against the provided schema
        await schema.validate(req.body, { abortEarly: false });
        // If validation passes, move to the next middleware or route handler
        next();
    }
    catch (err) {
        // If validation fails, capture the error
        const errors = err.inner.map((e) => ({
            path: e.path,
            message: e.message,
        }));
        // Send a 400 Bad Request response with the validation errors
        res.status(400).json({
            success: false,
            message: "Validation failed",
            errors,
        });
    }
};
exports.validator = validator;
//# sourceMappingURL=validaterRequiest.middelware.js.map
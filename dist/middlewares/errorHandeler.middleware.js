"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.CustomError = void 0;
const http_errors_1 = require("http-errors");
class CustomError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, CustomError.prototype);
    }
}
exports.CustomError = CustomError;
const errorHandler = (err, req, res, next) => {
    let statusCode;
    let message;
    if ((0, http_errors_1.isHttpError)(err)) {
        statusCode = err.statusCode;
        message = err.message;
    }
    else if (err instanceof CustomError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    else if (err.name === "EntityNotFoundError") {
        statusCode = 404;
        message = "The requested gem was not found.";
    }
    else {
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
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandeler.middleware.js.map
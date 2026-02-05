"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = void 0;
const errorHandeler_middleware_1 = require("./errorHandeler.middleware"); //
const notFound = (req, res, next) => {
    const error = new errorHandeler_middleware_1.CustomError(`Not Found - ${req.originalUrl}`, 404);
    next(error);
};
exports.notFound = notFound;
//# sourceMappingURL=notFoundHandler.js.map
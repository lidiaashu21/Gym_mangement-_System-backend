"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const logger = (req, res, next) => {
    const start = Date.now(); // 🔄 Start time
    res.on("finish", () => {
        const duration = Date.now() - start;
        const log = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;
        console.log(log); // 📦 Print to console (you can write to a file if needed)
    });
    next(); // 👉 Move to the next middleware or route
};
exports.logger = logger;
//# sourceMappingURL=logger.js.map
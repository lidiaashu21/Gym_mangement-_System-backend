"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppConfig = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.AppConfig = {
    name: process.env.APP_NAME || "gem_mangement",
    version: process.env.APP_VERSION || "1.0.0",
    env: process.env.NODE_ENV ||
        "development",
    port: parseInt(process.env.PORT || "6000", 10),
    baseUrl: process.env.BASE_URL || `https://localhost:${process.env.PORT || "6000"}`,
    apiPrefix: process.env.API_PREFIX || "/api",
    jwt: {
        secret: process.env.JWT_SECRET || "super secret key",
        expiresIn: "1d",
    },
};
//# sourceMappingURL=app.js.map
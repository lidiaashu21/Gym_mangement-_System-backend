"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const server_1 = __importDefault(require("./config/server"));
const app_1 = __importDefault(require("./app"));
(0, server_1.default)().then((server) => {
    server.use(app_1.default);
});
//# sourceMappingURL=server.js.map
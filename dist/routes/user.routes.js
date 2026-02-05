"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = __importDefault(require("../controller/user.controller"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const storage = multer_1.default.diskStorage({
    destination: (req, fill, cb) => {
        cb(null, path_1.default.join(__dirname, "../upload/User"));
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    },
});
const upload = (0, multer_1.default)({ storage });
const router = (0, express_1.Router)();
router.get("/", user_controller_1.default.getAll);
router.get("/by-type/:type", user_controller_1.default.getUserByType);
router.get("/:id", user_controller_1.default.getById);
router.post("/", upload.single("image"), user_controller_1.default.create);
router.put("/:id", upload.single("image"), user_controller_1.default.update); // fixed closing parenthesis
router.delete("/:id", user_controller_1.default.delete);
exports.default = router;
//# sourceMappingURL=user.routes.js.map
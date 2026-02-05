"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/item.routes.ts
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const item_controller_1 = require("../controller/item.controller");
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
// Setup multer for uploads
const storage = multer_1.default.diskStorage({
    destination: (req, fill, cb) => {
        cb(null, path_1.default.join(__dirname, "../upload/Item"));
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    },
});
const upload = (0, multer_1.default)({ storage });
// Routes
router.post("/", upload.single("image"), item_controller_1.ItemController.create);
router.get("/", item_controller_1.ItemController.getAll);
router.get("/:id", item_controller_1.ItemController.getById);
router.put("/:id", upload.single("image"), item_controller_1.ItemController.update);
router.delete("/:id", item_controller_1.ItemController.delete);
exports.default = router;
//# sourceMappingURL=item.route.js.map
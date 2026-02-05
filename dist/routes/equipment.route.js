"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/equipment.routes.ts
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const Equipment_controller_1 = require("../controller/Equipment.controller");
const router = (0, express_1.Router)();
const storage = multer_1.default.diskStorage({
    destination: (req, file, cd) => {
        cd(null, path_1.default.join(__dirname, "../upload/Equipment"));
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    },
});
const upload = (0, multer_1.default)({ storage });
router.get("/", Equipment_controller_1.EquipmentController.getAll);
router.get("/:id", Equipment_controller_1.EquipmentController.getById);
router.post("/", upload.single("image"), Equipment_controller_1.EquipmentController.create);
router.put("/:id", upload.single("image"), Equipment_controller_1.EquipmentController.update);
router.delete("/:id", Equipment_controller_1.EquipmentController.delete);
exports.default = router;
//# sourceMappingURL=equipment.route.js.map
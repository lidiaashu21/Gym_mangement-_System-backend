"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const diet_item_controller_1 = require("../controller/diet-item.controller");
const router = (0, express_1.Router)();
router.post("/", diet_item_controller_1.DietItemController.create);
router.get("/", diet_item_controller_1.DietItemController.getAll);
router.get("/:id", diet_item_controller_1.DietItemController.getById);
router.put("/:id", diet_item_controller_1.DietItemController.update);
router.delete("/:id", diet_item_controller_1.DietItemController.delete);
exports.default = router;
//# sourceMappingURL=diet-item.route.js.map
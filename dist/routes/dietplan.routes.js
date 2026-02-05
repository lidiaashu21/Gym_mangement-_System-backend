"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dietplan_controller_1 = require("../controller/dietplan.controller");
const router = (0, express_1.Router)();
router.post("/", dietplan_controller_1.DietPlanController.create);
router.get("/", dietplan_controller_1.DietPlanController.getAll);
router.get("/:id", dietplan_controller_1.DietPlanController.getById);
router.put("/:id", dietplan_controller_1.DietPlanController.update);
router.delete("/:id", dietplan_controller_1.DietPlanController.delete);
exports.default = router;
//# sourceMappingURL=dietplan.routes.js.map
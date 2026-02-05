"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workoutplan_controller_1 = require("../controller/workoutplan.controller");
const router = (0, express_1.Router)();
router.post("/", workoutplan_controller_1.WorkoutPlanController.create);
router.get("/", workoutplan_controller_1.WorkoutPlanController.findAll);
router.get("/:id", workoutplan_controller_1.WorkoutPlanController.findOne);
router.put("/:id", workoutplan_controller_1.WorkoutPlanController.update);
router.delete("/:id", workoutplan_controller_1.WorkoutPlanController.remove);
exports.default = router;
//# sourceMappingURL=workoutplan.routes.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/WorkoutSessionRouter.ts
const express_1 = require("express");
const workoutseassion_controller_1 = require("../controller/workoutseassion.controller");
const router = (0, express_1.Router)();
router.post("/", workoutseassion_controller_1.WorkoutSessionController.create);
router.get("/", workoutseassion_controller_1.WorkoutSessionController.findAll);
router.get("/:id", workoutseassion_controller_1.WorkoutSessionController.findOne);
router.put("/:id", workoutseassion_controller_1.WorkoutSessionController.update);
router.delete("/:id", workoutseassion_controller_1.WorkoutSessionController.remove);
exports.default = router;
//# sourceMappingURL=workoutsession.route.js.map
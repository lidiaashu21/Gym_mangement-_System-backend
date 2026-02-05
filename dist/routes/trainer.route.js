"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const trainer_controller_1 = require("../controller/trainer.controller");
const router = (0, express_1.Router)();
router.get("/", trainer_controller_1.TrainerController.getAll);
router.get("/:id", trainer_controller_1.TrainerController.getById);
router.post("/", trainer_controller_1.TrainerController.create);
router.put("/:id", trainer_controller_1.TrainerController.update);
router.delete("/:id", trainer_controller_1.TrainerController.delete);
exports.default = router;
//# sourceMappingURL=trainer.route.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const memebershipplan_controller_1 = require("../controller/memebershipplan.controller");
const router = (0, express_1.Router)();
router.get("/", memebershipplan_controller_1.MembershipPlanController.getAll);
router.get("/:id", memebershipplan_controller_1.MembershipPlanController.getById);
router.post("/", memebershipplan_controller_1.MembershipPlanController.create);
router.put("/:id", memebershipplan_controller_1.MembershipPlanController.update);
router.delete("/:id", memebershipplan_controller_1.MembershipPlanController.delete);
exports.default = router;
//# sourceMappingURL=membershipPlan.route.js.map
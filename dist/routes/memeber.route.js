"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const member_controller_1 = require("../controller/member.controller");
const router = (0, express_1.Router)();
const memberController = new member_controller_1.MemberController();
router.get("/", member_controller_1.MemberController.getAll);
router.get("/:id", member_controller_1.MemberController.getById);
router.post("/", member_controller_1.MemberController.create);
router.put("/:id", member_controller_1.MemberController.update);
router.delete("/:id", member_controller_1.MemberController.delete);
exports.default = router;
//# sourceMappingURL=memeber.route.js.map
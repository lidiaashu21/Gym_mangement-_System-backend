"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// routes/attendance.routes.ts
const express_1 = require("express");
const Attendance_controller_1 = require("../controller/Attendance.controller");
const router = (0, express_1.Router)();
router.get("/", Attendance_controller_1.AttendanceController.getAll);
router.get("/:id", Attendance_controller_1.AttendanceController.getById);
router.post("/", Attendance_controller_1.AttendanceController.create);
router.put("/:id", Attendance_controller_1.AttendanceController.update);
router.delete("/:id", Attendance_controller_1.AttendanceController.delete);
exports.default = router;
//# sourceMappingURL=attendance.route.js.map
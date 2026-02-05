// routes/attendance.routes.ts
import { Router } from "express";
import { AttendanceController } from "../controller/Attendance.controller";
import { requireAdmin, authenticate } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const attendanceSchema = yup.object({
  memberId: yup.string().required("Member ID is required"),
  date: yup.string().required("Date is required"),
  status: yup
    .string()
    .oneOf(["present", "absent"], " Status must be 'present' or 'absent'")
    .required(),
});
router.get("/", authenticate, requireAdmin, AttendanceController.getAll);
router.get(
  "/:id",

  authenticate,
  AttendanceController.getById as any
);
router.post(
  "/",
  authenticate,
  validator(attendanceSchema),
  AttendanceController.create
);
router.put(
  "/:id",

  requireAdmin,
  authenticate,
  validator(attendanceSchema),
  AttendanceController.update as any
);
router.delete(
  "/:id",

  requireAdmin,
  authenticate,
  AttendanceController.delete as any
);

export default router;

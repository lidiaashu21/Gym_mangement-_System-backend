import { Router } from "express";
import { ScheduleController } from "../controller/schedule.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const scheduleSchema = yup.object({
  title: yup.string().required("Schedule title is required"),
  startDate: yup.date().required("Start date is required"),
  endDate: yup.date().required("End date is required"),
  trainerId: yup.number().required("Trainer ID is required"),
});
router.get("/", authenticate, ScheduleController.getAll);
router.get("/:id", authenticate, ScheduleController.getById);
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(scheduleSchema),
  ScheduleController.create
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(scheduleSchema),
  ScheduleController.update
);
router.delete("/:id", authenticate, requireAdmin, ScheduleController.delete);
export default router;

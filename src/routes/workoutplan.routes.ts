import { Router } from "express";
import { WorkoutPlanController } from "../controller/workoutplan.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const workoutPlanSchema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  trainerId: yup
    .string()

    .required("Trainer ID is required"),
});
router.post(
  "/",
  authenticate,
  validator(workoutPlanSchema),
  requireAdmin,
  WorkoutPlanController.create
);
router.get("/", authenticate, WorkoutPlanController.findAll);
router.get("/:id", authenticate, WorkoutPlanController.findOne as any);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(workoutPlanSchema),
  WorkoutPlanController.update as any
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  WorkoutPlanController.remove as any
);

export default router;

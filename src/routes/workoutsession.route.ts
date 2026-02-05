// src/routes/WorkoutSessionRouter.ts
import { Router } from "express";
import { WorkoutSessionController } from "../controller/workoutseassion.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();

const workoutSessionSchema = yup.object({
  name: yup.string().required("Session name is required"),
  sets: yup
    .number()
    .required("Number of sets is required")
    .min(1, "Sets must be at least 1"),
  reps: yup
    .number()
    .required("Number of reps is required")
    .min(1, "Reps must be at least 1"),
  workoutPlanId: yup.string().required("Workout Plan ID is required"),
});
router.get("/", authenticate, WorkoutSessionController.findAll);

// 🔹 Get workout session by ID → any logged-in user
router.get("/:id", authenticate, WorkoutSessionController.findOne as any);

// 🔹 Create workout session → only admin
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(workoutSessionSchema),
  WorkoutSessionController.create
);

// 🔹 Update workout session → only admin
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(workoutSessionSchema),

  WorkoutSessionController.update as any
);

// 🔹 Delete workout session → only admin
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  WorkoutSessionController.remove as any
);

export default router;

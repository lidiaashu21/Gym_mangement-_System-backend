import { Router } from "express";
import { DietPlanController } from "../controller/dietplan.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";

const dietPlanSchema = yup.object({
  title: yup.string().required("Diet Plan title  is required"),
  trainerId: yup.string().required("Trainer ID is required"),
  memeberId: yup.string().required("Trainer ID is required"),
});

const router = Router();

router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(dietPlanSchema),
  DietPlanController.create
);
router.get("/", authenticate, DietPlanController.getAll);
router.get("/:id", authenticate, DietPlanController.getById as any);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(dietPlanSchema),
  DietPlanController.update as any
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  DietPlanController.delete as any
);

export default router;

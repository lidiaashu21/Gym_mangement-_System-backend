import { Router } from "express";
import { DietItemController } from "../controller/diet-item.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";

const dietItemSchema = yup.object({
  name: yup.string().required("Diet item name is required"),
  quantity: yup.number().required("Calories are required").positive(),
  time: yup.string().oneOf(["breakfast", "lunch", "dinner"]).required(),
  dietPlanId: yup.string().required("DietPlanID is required"),
});

const router = Router();

router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(dietItemSchema),
  DietItemController.create
);
router.get("/", authenticate, DietItemController.getAll);
router.get("/:id", authenticate, DietItemController.getById as any);
router.put(
  "/:id",
  authenticate,
  validator(dietItemSchema),
  requireAdmin,
  DietItemController.update as any
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  DietItemController.delete as any
);

export default router;

import { Router } from "express";
import { TrainerController } from "../controller/trainer.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const trainerSchema = yup.object({
  specialization: yup.string().required("Specialization is required"),
  experienceYear: yup
    .number()
    .required("Experience years is required")
    .min(0, "Experience must be 0 or more"),
  certificate: yup.string().required("Certificate is required"),
});
router.get("/", authenticate, TrainerController.getAll);
router.get("/:id", authenticate, TrainerController.getById);
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(trainerSchema),
  TrainerController.create
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(trainerSchema),
  TrainerController.update
);
router.delete("/:id", authenticate, requireAdmin, TrainerController.delete);
export default router;

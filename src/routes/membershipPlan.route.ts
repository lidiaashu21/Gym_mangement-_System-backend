import { Router } from "express";
import { MembershipPlanController } from "../controller/memebershipplan.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";

const router = Router();
const membershipPlanSchema = yup.object({
  name: yup.string().required("Plan name is required"),
  price: yup.number().required("Price is required").min(0),
  durationInMonth: yup.number().required("Duration is required").min(1),
  description: yup
    .array()
    .of(yup.string())
    .required("Description are required"),
});
router.get("/", authenticate, MembershipPlanController.getAll);
router.get("/:id", authenticate, MembershipPlanController.getById);
router.post(
  "/",
  authenticate,
  requireAdmin,

  validator(membershipPlanSchema),
  MembershipPlanController.create
);
router.put("/:id", authenticate, requireAdmin, MembershipPlanController.update);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  validator(membershipPlanSchema),
  MembershipPlanController.delete
);

export default router;

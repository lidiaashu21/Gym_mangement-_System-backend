import { Router } from "express";
import { SubscriptionController } from "../controller/subscription.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const subscriptionSchema = yup.object({
  memberId: yup
    .string()

    .required("Member ID is required"),
  planId: yup
    .string()

    .required("Plan ID is required"),
  paymentId: yup.string().required("Plan ID is required"),
  startDate: yup.date().required("Start date is required"),
  endDate: yup.date().required("End date is required"),
});
router.get("/", authenticate, requireAdmin, SubscriptionController.getAll);
router.get("/:id", authenticate, SubscriptionController.getById);
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(subscriptionSchema),
  SubscriptionController.create
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(subscriptionSchema),
  SubscriptionController.update
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  SubscriptionController.delete
);

export default router;

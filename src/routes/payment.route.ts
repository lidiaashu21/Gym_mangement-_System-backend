import { Router } from "express";
import { PaymentController } from "../controller/payment.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const paymentSchema = yup.object({
  subscriptionId: yup.string().required("Member ID is required"),
  amount: yup.number().required("Amount is required").min(0),
  paymentMethod: yup.string().required("Payment method is required"),
  date: yup.date().required("Payment date is required"),
});
const router = Router();

router.get("/", authenticate, requireAdmin, PaymentController.getAll);
router.get("/:id", authenticate, PaymentController.getById);
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(paymentSchema),
  PaymentController.create
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(paymentSchema),
  PaymentController.update
);
router.delete("/:id", authenticate, requireAdmin, PaymentController.delete);

export default router;

import { Router } from "express";
import { MemberController } from "../controller/member.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const memberSchema = yup.object({
  name: yup.string().required("Member name is required"),
});

const memberController = new MemberController();
router.get("/", authenticate, requireAdmin, MemberController.getAll);
router.get("/:id", authenticate, MemberController.getById as any);
router.post(
  "/",
  authenticate,
  requireAdmin,
  validator(memberSchema),
  MemberController.create as any
);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  validator(memberSchema),
  MemberController.update as any
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  MemberController.delete as any
);

export default router;

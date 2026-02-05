import { Router } from "express";
import UserController from "../controller/user.controller";
import multer from "multer";
import path from "path";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { uploadImage } from "../middlewares/upload.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../upload/User"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

const router = Router();
const userSchema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required(),
  phone: yup.string().required("Phone is required"),
  password: yup.string().min(6, "Password must be at least 6 characters"),
  role: yup.string().oneOf(["Admin", "Trainer", "Member"]).required(),
});

router.get("/", authenticate, requireAdmin, UserController.getAll);
router.get(
  "/by-type/:type",
  authenticate,
  requireAdmin,
  UserController.getUserByType as any
);
router.get("/:id", authenticate, UserController.getById as any);

/**
 * 🔒 Admin-only routes
 */
router.post(
  "/",
  authenticate,
  requireAdmin,
  uploadImage,
  validator(userSchema),
  upload.single("image"),
  UserController.create as any
);

router.put(
  "/:id",
  authenticate,
  requireAdmin,
  uploadImage,
  validator(userSchema),
  upload.single("image"),
  UserController.update as any
);

router.delete("/:id", authenticate, requireAdmin, UserController.delete as any);

export default router;

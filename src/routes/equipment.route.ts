// src/routes/equipment.routes.ts
import { Router } from "express";
import multer from "multer";
import path from "path";
import { EquipmentController } from "../controller/Equipment.controller";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { uploadImage } from "../middlewares/upload.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const equipmentSchema = yup.object({
  name: yup.string().required("Equipment name is required"),
  type: yup.string().required("Equipment type is required"),
  description: yup.string().required("Description is required"),
  quantity: yup.number().required("Quantity is required").min(0),
});
const storage = multer.diskStorage({
  destination: (req, file, cd) => {
    cd(null, path.join(__dirname, "../upload/Equipment"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });
router.get("/", authenticate, EquipmentController.getAll);
router.get("/:id", authenticate, EquipmentController.getById as any);
// router.post("/", upload.single("image"), EquipmentController.create);
router.post(
  "/",
  authenticate,
  uploadImage,
  requireAdmin,
  validator(equipmentSchema),
  EquipmentController.create
);
router.put(
  "/:id",
  authenticate,
  uploadImage,
  requireAdmin,
  upload.single("image"),
  validator(equipmentSchema),
  EquipmentController.update as any
);
router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  EquipmentController.delete as any
);

export default router;

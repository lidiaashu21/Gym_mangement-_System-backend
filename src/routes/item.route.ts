// src/routes/item.routes.ts
import { Router } from "express";
import multer from "multer";

import { ItemController } from "../controller/item.controller";
import path from "path";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { uploadImage } from "../middlewares/upload.middleware";
import { validator } from "../middlewares/validaterRequiest.middelware";
import * as yup from "yup";
const router = Router();
const itemSchema = yup.object({
  name: yup.string().required("Item name is required"),
  catagory: yup.string().required("Item catarory is required"),
  description: yup.string().required("Description is required"),
  quantity: yup.number().required("Quantity is required").min(0),
});
// Setup multer for uploads
const storage = multer.diskStorage({
  destination: (req, fill, cb) => {
    cb(null, path.join(__dirname, "../upload/Item"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// Routes
router.post(
  "/",
  authenticate,
  requireAdmin,
  uploadImage,
  upload.single("image"),
  ItemController.create
);
router.get("/", authenticate, ItemController.getAll);
router.get("/:id", authenticate, ItemController.getById as any);
router.put(
  "/:id",
  authenticate,
  requireAdmin,
  uploadImage,
  upload.single("image"),
  ItemController.update as any
);
router.delete("/:id", authenticate, requireAdmin, ItemController.delete as any);

export default router;

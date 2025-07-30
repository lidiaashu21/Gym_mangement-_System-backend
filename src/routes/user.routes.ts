import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { upload } from "../middleware/upload";

const router = Router();

router.get("/", UserController.getAll);
router.get("/:id", UserController.getById);
router.get("/by-type/:type", UserController.getUserByType);
router.post("/", upload.single("image"), UserController.create as any); // Cast to any to handle file upload
router.put("/:id", UserController.update);
router.delete("/:id", UserController.delete);

export default router;

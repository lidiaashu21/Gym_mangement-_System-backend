// src/routes/auth.ts
import { Router } from "express";
import { login } from "../controller/auth.controller";
import { limiter } from "../middlewares/ratelimiter";
const router = Router();

// ✅ Public route (no auth required)
router.post("/login", limiter, login);

export default router;

import * as express from "express";
const { Router } = express;
import * as path from "path";

import attendanceRoutes from "./attendance.route";
import authRoutes from "./auth.route";
import dietitemRoutes from "./diet-item.route";
import dietplanRoutes from "./dietplan.routes";
import equipmentRoutes from "./equipment.route";
import itemRoutes from "./item.route";
import memberRoutes from "./member.route";
import membershipPlanRoutes from "./membershipPlan.route";
import paymentRoutes from "./payment.route";
import scheduleRoutes from "./schedule.route";
import subscriptionRoutes from "./subscription.route";
import trainerRoutes from "./trainer.route";
import userRoutes from "./user.routes";
import workoutPlanRoutes from "./workoutplan.routes";
import workoutSessionRoutes from "./workoutsession.route";
const router = Router();

// // router.use('/uploads/equipment', express.static(path.join(__dirname, '..', 'uploads/equipment')));
// // router.use('/equipment', equipmentRoutes);

// // router.use('/uploads/items', express.static(path.join(__dirname, '..', 'uploads/items')));
// router.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

router.use("/attendance", attendanceRoutes);
router.use("/auth", authRoutes);
router.use("/dietitem", dietitemRoutes);
router.use("/dietplan", dietplanRoutes);
router.use("/equipment", equipmentRoutes);
router.use("/item", itemRoutes);
router.use("/member", memberRoutes);
router.use("/membershipplan", membershipPlanRoutes);
router.use("/payment", paymentRoutes);
router.use("/schedule", scheduleRoutes);
router.use("/subscription", subscriptionRoutes);
router.use("/trainer", trainerRoutes);
router.use("/user", userRoutes);
router.use("/workoutplan", workoutPlanRoutes);
router.use("/workoutsession", workoutSessionRoutes);
export default router;

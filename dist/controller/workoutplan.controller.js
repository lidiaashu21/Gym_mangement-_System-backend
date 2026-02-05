"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutPlanController = void 0;
const Workoutplan_1 = require("../entities/Workoutplan");
const data_source_1 = __importDefault(require("../config/data-source"));
const workoutPlanRepo = data_source_1.default.getRepository(Workoutplan_1.WorkoutPlan);
class WorkoutPlanController {
    static async create(req, res) {
        try {
            const workoutPlan = workoutPlanRepo.create(req.body);
            const result = await workoutPlanRepo.save(workoutPlan);
            res.status(201).json({ success: true, data: result });
        }
        catch (error) {
            res.status(400).json({ success: false, error });
        }
    }
    static async findAll(req, res) {
        try {
            const plans = await workoutPlanRepo.find({
                relations: ["member", "trainer", "sessions"],
            });
            res.json({ success: true, data: plans });
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
    static async findOne(req, res) {
        try {
            const plan = await workoutPlanRepo.findOne({
                where: { id: req.params.id },
                relations: ["member", "trainer", "sessions"],
            });
            if (!plan)
                return res.status(404).json({ success: false, message: "Not found" });
            res.json({ success: true, data: plan });
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
    static async update(req, res) {
        try {
            const plan = await workoutPlanRepo.findOneBy({ id: req.params.id });
            if (!plan)
                return res.status(404).json({ success: false, message: "Not found" });
            workoutPlanRepo.merge(plan, req.body);
            const result = await workoutPlanRepo.save(plan);
            res.json({ success: true, data: result });
        }
        catch (error) {
            res.status(400).json({ success: false, error });
        }
    }
    static async remove(req, res) {
        try {
            const plan = await workoutPlanRepo.findOneBy({ id: req.params.id });
            if (!plan)
                return res.status(404).json({ success: false, message: "Not found" });
            await workoutPlanRepo.remove(plan);
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
}
exports.WorkoutPlanController = WorkoutPlanController;
//# sourceMappingURL=workoutplan.controller.js.map
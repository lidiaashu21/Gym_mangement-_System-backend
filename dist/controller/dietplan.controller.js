"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DietPlanController = void 0;
const dietplan_service_1 = require("../service/dietplan.service");
const dietPlanService = new dietplan_service_1.DietPlanService();
class DietPlanController {
    static async getAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await dietPlanService.getAll(page, limit);
            res.status(200).json({
                success: true,
                page,
                limit,
                data: result.data,
            });
        }
        catch (error) {
            next(error); // Delegate error handling to centralized middleware
        }
    }
    static async getById(req, res, next) {
        try {
            const dietPlan = await dietPlanService.getById(req.params.id);
            if (!dietPlan) {
                return res
                    .status(404)
                    .json({ success: false, message: "Attendance not found" });
            }
            res.status(200).json({ success: true, data: dietPlan });
        }
        catch (error) {
            next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const newDietplan = await dietPlanService.create(req.body);
            res.status(201).json({ success: true, data: newDietplan });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const updatedDietplan = await dietPlanService.update(req.params.id, req.body);
            if (!updatedDietplan) {
                return res
                    .status(404)
                    .json({ success: false, message: "Attendance not found" });
            }
            res.status(200).json({ success: true, data: updatedDietplan });
        }
        catch (error) {
            next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const deleted = await dietPlanService.delete(req.params.id);
            if (!deleted) {
                return res
                    .status(404)
                    .json({ success: false, message: "Dietplan not found" });
            }
            res.status(204).send(); // No Content
        }
        catch (error) {
            next(error);
        }
    }
}
exports.DietPlanController = DietPlanController;
//# sourceMappingURL=dietplan.controller.js.map
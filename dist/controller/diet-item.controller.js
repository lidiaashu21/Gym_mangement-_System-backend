"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DietItemController = void 0;
const diet_item_service_1 = require("../service/diet-item.service");
const dietItemService = new diet_item_service_1.DietItemService();
class DietItemController {
    static async getAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await dietItemService.getAll(page, limit);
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
            const dietItem = await dietItemService.getById(req.params.id);
            if (!dietItem) {
                return res
                    .status(404)
                    .json({ success: false, message: "Diet-item not found" });
            }
            res.status(200).json({ success: true, data: dietItem });
        }
        catch (error) {
            next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const { id, foodName, quantity, time, dietPlan } = req.body;
            const newDietItem = await dietItemService.create({
                id,
                foodName,
                quantity,
                time,
                dietPlan,
            });
            res.status(201).json({ success: true, data: newDietItem });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const updatedDietItem = await dietItemService.update(req.params.id, req.body);
            if (!updatedDietItem) {
                return res
                    .status(404)
                    .json({ success: false, message: "Diet-Item not found" });
            }
            res.status(200).json({ success: true, data: updatedDietItem });
        }
        catch (error) {
            next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const deleted = await dietItemService.delete(req.params.id);
            if (!deleted) {
                return res
                    .status(404)
                    .json({ success: false, message: "Diet-item not found" });
            }
            res.status(204).send(); // No Content
        }
        catch (error) {
            next(error);
        }
    }
}
exports.DietItemController = DietItemController;
//# sourceMappingURL=diet-item.controller.js.map
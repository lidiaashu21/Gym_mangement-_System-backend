"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemController = void 0;
const item_service_1 = require("../service/item.service");
const itemService = new item_service_1.ItemService();
class ItemController {
    static async getAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await itemService.getAll(page, limit);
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
            const item = await itemService.getById(req.params.id);
            if (!item) {
                return res
                    .status(404)
                    .json({ success: false, message: "Item not found" });
            }
            res.status(200).json({ success: true, data: item });
        }
        catch (error) {
            next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const { name, description, category, isAvailable } = req.body;
            const newItem = await itemService.create({
                name,
                description,
                category,
                isAvailable,
            });
            res.status(201).json({ success: true, data: newItem });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const updatedItem = await itemService.update(req.params.id, req.body);
            if (!updatedItem) {
                return res
                    .status(404)
                    .json({ success: false, message: "Item not found" });
            }
            res.status(200).json({ success: true, data: updatedItem });
        }
        catch (error) {
            next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const deleted = await itemService.delete(req.params.id);
            if (!deleted) {
                return res
                    .status(404)
                    .json({ success: false, message: "Item not found" });
            }
            res.status(204).send(); // No Content
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ItemController = ItemController;
//# sourceMappingURL=item.controller.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrainerController = void 0;
const trainer_service_1 = require("../service/trainer.service");
const service = new trainer_service_1.TrainerService();
class TrainerController {
    static async getAll(req, res) {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = await service.getAll(page, limit);
        res.status(result.statusCode || 500).json(result);
    }
    static async getById(req, res) {
        const result = await service.getById(req.params.id);
        res.status(result.statusCode || 500).json(result);
    }
    static async create(req, res) {
        const result = await service.create(req.body);
        res.status(result.statusCode || 500).json(result);
    }
    static async update(req, res) {
        const result = await service.update(req.params.id, req.body);
        res.status(result.statusCode || 500).json(result);
    }
    static async delete(req, res, next) {
        try {
            const result = await service.delete(req.params.id);
            res.status(result.statusCode || 500).json(result);
        }
        catch (error) {
            next(error);
        }
    }
}
exports.TrainerController = TrainerController;
//# sourceMappingURL=trainer.controller.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionController = void 0;
const subscription_service_1 = require("../service/subscription.service");
const service = new subscription_service_1.SubscriptionService();
class SubscriptionController {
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
    static async delete(req, res) {
        const result = await service.delete(req.params.id);
        res.status(result.statusCode || 500).json(result);
    }
}
exports.SubscriptionController = SubscriptionController;
//# sourceMappingURL=subscription.controller.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const payment_service_1 = require("../service/payment.service");
const payment = new payment_service_1.PaymentService();
class PaymentController {
    static async getAll(req, res) {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = await payment.getAll(page, limit);
        res.status(result.statusCode || 500).json(result);
    }
    static async getById(req, res) {
        const result = await payment.getById(req.params.id);
        res.status(result.statusCode || 500).json(result);
    }
    static async create(req, res) {
        const result = await payment.create(req.body);
        res.status(result.statusCode || 500).json(result);
    }
    static async update(req, res) {
        const result = await payment.update(req.params.id, req.body);
        res.status(result.statusCode || 500).json(result);
    }
    static async delete(req, res) {
        const result = await payment.delete(req.params.id);
        res.status(result.statusCode || 500).json(result);
    }
}
exports.PaymentController = PaymentController;
//# sourceMappingURL=payment.controller.js.map
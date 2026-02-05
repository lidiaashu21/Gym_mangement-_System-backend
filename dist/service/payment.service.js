"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const data_source_1 = __importDefault(require("../config/data-source"));
const Payment_1 = require("../entities/Payment");
class PaymentService {
    constructor() {
        this.paymentRepo = data_source_1.default.getRepository(Payment_1.Payment);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [data, total] = await this.paymentRepo.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
                order: { date: "DESC" },
            });
            return {
                success: true,
                data,
                statusCode: 200,
                message: "Payments fetched successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async getById(id) {
        try {
            const payment = await this.paymentRepo.findOneBy({ id });
            if (!payment) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Payment not found",
                };
            }
            return { success: true, data: payment, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const payment = this.paymentRepo.create(data);
            const saved = await this.paymentRepo.save(payment);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Payment created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.paymentRepo.update(id, data);
            const updated = await this.paymentRepo.findOneBy({ id });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Payment not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Payment updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.paymentRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Payment not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Payment deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.PaymentService = PaymentService;
//# sourceMappingURL=payment.service.js.map
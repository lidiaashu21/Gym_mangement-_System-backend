"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DietPlanService = void 0;
const Dietplan_1 = require("../entities/Dietplan");
const data_source_1 = __importDefault(require("../config/data-source"));
class DietPlanService {
    constructor() {
        this.dietPlanRepo = data_source_1.default.getRepository(Dietplan_1.DietPlan);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.dietPlanRepo.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
                order: { createdAt: "DESC" },
            });
            return {
                success: true,
                data: { item, total, page, limit },
                statusCode: 200,
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async getById(id) {
        try {
            const dietPlan = await this.dietPlanRepo.findOneBy({ id });
            if (!dietPlan) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "DietPlan not found",
                };
            }
            return { success: true, data: dietPlan, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const dietPlan = this.dietPlanRepo.create(data);
            const saved = await this.dietPlanRepo.save(dietPlan);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Diet Plan created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.dietPlanRepo.update(id, data);
            const updated = await this.dietPlanRepo.findOneBy({ id });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Diet Plan not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Diet Plan updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.dietPlanRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Diet Plan not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Diet Plan deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.DietPlanService = DietPlanService;
//# sourceMappingURL=dietplan.service.js.map
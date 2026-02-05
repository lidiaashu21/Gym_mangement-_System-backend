"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MembershipPlanService = void 0;
const data_source_1 = __importDefault(require("../config/data-source"));
const MembershipPlan_1 = require("../entities/MembershipPlan");
class MembershipPlanService {
    constructor() {
        this.planRepo = data_source_1.default.getRepository(MembershipPlan_1.MembershipPlan);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [data, total] = await this.planRepo.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
            });
            return {
                success: true,
                data,
                statusCode: 200,
                message: "Membership plans fetched successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async getById(id) {
        try {
            const plan = await this.planRepo.findOneBy({ id });
            if (!plan) {
                return { success: false, statusCode: 404, message: "Plan not found" };
            }
            return { success: true, data: plan, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const plan = this.planRepo.create(data);
            const saved = await this.planRepo.save(plan);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Membership plan created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.planRepo.update(id, data);
            const updated = await this.planRepo.findOneBy({ id });
            if (!updated) {
                return { success: false, statusCode: 404, message: "Plan not found" };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Plan updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.planRepo.delete(id);
            if (result.affected === 0) {
                return { success: false, statusCode: 404, message: "Plan not found" };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Plan deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.MembershipPlanService = MembershipPlanService;
//# sourceMappingURL=memebership.service.js.map
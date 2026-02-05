"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutPlanService = void 0;
const Workoutplan_1 = require("../entities/Workoutplan");
const data_source_1 = __importDefault(require("../config/data-source"));
class WorkoutPlanService {
    constructor() {
        this.wopRepo = data_source_1.default.getRepository(Workoutplan_1.WorkoutPlan);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [data, total] = await this.wopRepo.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
                relations: ["member", "trainer", "workoutSeasion"],
                order: { createAt: "ASC" },
            });
            return {
                success: true,
                data,
                statusCode: 200,
            };
        }
        catch (error) {
            return {
                success: false,
                error,
                statusCode: 500,
            };
        }
    }
    async getById(id) {
        try {
            const wop = await this.wopRepo.findOne({
                where: { id },
                relations: ["member", "trainer", "workoutSeasion"],
            });
            if (!wop) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "The specify WorkoutPlan  is not found",
                };
            }
            return { success: true, data: wop, statusCode: 200 };
        }
        catch (error) {
            return {
                success: false,
                error,
                statusCode: 500,
            };
        }
    }
    async create(data) {
        try {
            const wop = await this.wopRepo.create(data);
            const save = await this.wopRepo.save(wop);
            return {
                success: true,
                data: save,
                statusCode: 201,
                message: "The workoutPlan create sucessfully",
            };
        }
        catch (error) {
            return {
                success: false,
                error,
                statusCode: 500,
            };
        }
    }
    async update(id, data) {
        try {
            await this.wopRepo.update(id, data);
            const updatedWOP = await this.wopRepo.findOne({
                where: { id },
                relations: ["member", "trainer", "workoutSeasion"],
            });
            if (!updatedWOP) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "The specify workoutplan is not found",
                };
            }
            return {
                success: true,
                data: updatedWOP,
                statusCode: 200,
                message: "The workoutplan updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.wopRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "the  workoutplan not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "workoutplan deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.WorkoutPlanService = WorkoutPlanService;
//# sourceMappingURL=workoutplan.service.js.map
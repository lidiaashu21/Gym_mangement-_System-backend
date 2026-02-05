"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DietItemService = void 0;
const Dietitem_1 = require("../entities/Dietitem");
const data_source_1 = __importDefault(require("../config/data-source"));
class DietItemService {
    constructor() {
        this.dietItemRepo = data_source_1.default.getRepository(Dietitem_1.DietItem);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.dietItemRepo.findAndCount({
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
            const dietItem = await this.dietItemRepo.findOneBy({ id });
            if (!dietItem) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Diet Item not found",
                };
            }
            return { success: true, data: dietItem, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const dietItem = this.dietItemRepo.create(data); // <-- fix here
            const saved = await this.dietItemRepo.save(dietItem);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Diet Item created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.dietItemRepo.update(id, data);
            const updated = await this.dietItemRepo.findOneBy({ id });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Diet Item not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Diet Item updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.dietItemRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Diet Item not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Diet Item deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.DietItemService = DietItemService;
//# sourceMappingURL=diet-item.service.js.map
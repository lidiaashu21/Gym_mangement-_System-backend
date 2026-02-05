"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentService = void 0;
const Equipment_1 = require("../entities/Equipment");
const data_source_1 = __importDefault(require("../config/data-source"));
class EquipmentService {
    constructor() {
        this.equipmentRepo = data_source_1.default.getRepository(Equipment_1.Equipment);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.equipmentRepo.findAndCount({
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
            const equipment = await this.equipmentRepo.findOneBy({ id });
            if (!equipment) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Equipment not found",
                };
            }
            return { success: true, data: equipment, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data, imagePath) {
        try {
            const equipment = this.equipmentRepo.create({
                ...data,
                imagePath,
            });
            const saved = await this.equipmentRepo.save(equipment);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Equipment created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.equipmentRepo.update(id, data);
            const updated = await this.equipmentRepo.findOneBy({ id });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Equipment not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Equipment updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.equipmentRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Equipment not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Equipment deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.EquipmentService = EquipmentService;
//# sourceMappingURL=Equipment.service.js.map
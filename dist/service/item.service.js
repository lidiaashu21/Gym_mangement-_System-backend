"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemService = void 0;
const Item_1 = require("../entities/Item");
const data_source_1 = __importDefault(require("../config/data-source"));
class ItemService {
    constructor() {
        this.itemRepo = data_source_1.default.getRepository(Item_1.Item);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.itemRepo.findAndCount({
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
            const item = await this.itemRepo.findOneBy({ id });
            if (!item) {
                return { success: false, statusCode: 404, message: "Item not found" };
            }
            return { success: true, data: item, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data, imagePath) {
        try {
            const item = this.itemRepo.create({
                ...data,
                imagePath,
            });
            const saved = await this.itemRepo.save(item);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Item created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.itemRepo.update(id, data);
            const updated = await this.itemRepo.findOneBy({ id });
            if (!updated) {
                return { success: false, statusCode: 404, message: "Item not found" };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Item updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.itemRepo.delete(id);
            if (result.affected === 0) {
                return { success: false, statusCode: 404, message: "Item not found" };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Item deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.ItemService = ItemService;
//# sourceMappingURL=item.service.js.map
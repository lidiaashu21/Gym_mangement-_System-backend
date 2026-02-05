"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const User_1 = require("../entities/User");
const data_source_1 = __importDefault(require("../config/data-source"));
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserService {
    constructor() {
        this.userRepo = data_source_1.default.getRepository(User_1.User);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.userRepo.findAndCount({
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
            const user = await this.userRepo.findOneBy({ id });
            if (!user) {
                return { success: false, statusCode: 404, message: "User not found" };
            }
            return { success: true, data: user, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async getUserByType(type) {
        try {
            const user = await this.userRepo.find({
                where: { role: type },
            });
            if ((user.length = 0)) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "The User not found",
                };
            }
            return {
                success: true,
                data: user,
                statusCode: 200,
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data, imagePath) {
        try {
            const exists = await this.userRepo.findOneBy({ email: data.email });
            if (exists) {
                return {
                    success: false,
                    statusCode: 409,
                    message: "Email already exist",
                };
            }
            const saltRound = 10;
            const hashedPassword = await bcrypt_1.default.hash(data.password, saltRound);
            const user = this.userRepo.create({
                ...data,
                password: hashedPassword,
                imagePath,
            });
            const saved = await this.userRepo.save(user);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "User created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.userRepo.update(id, data);
            const updated = await this.userRepo.findOneBy({ id });
            if (!updated) {
                return { success: false, statusCode: 404, message: "User not found" };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "User updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.userRepo.delete(id);
            if (result.affected === 0) {
                return { success: false, statusCode: 404, message: "User not found" };
            }
            return {
                success: true,
                statusCode: 200,
                message: "User deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.UserService = UserService;
//# sourceMappingURL=User.service.js.map
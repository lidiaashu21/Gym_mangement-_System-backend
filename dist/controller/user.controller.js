"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const User_service_1 = require("../service/User.service");
const User_1 = require("../entities/User");
const userService = new User_service_1.UserService();
class UserController {
    static async getAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await userService.getAll(page, limit);
            res.status(200).json({
                success: true,
                page,
                limit,
                data: result.data,
            });
        }
        catch (error) {
            next(error); // Delegate error handling to centralized middleware
        }
    }
    static async getById(req, res, next) {
        try {
            const user = await userService.getById(req.params.id);
            if (!user) {
                return res
                    .status(404)
                    .json({ success: false, message: "User not found" });
            }
            res.status(200).json({ success: true, data: user });
        }
        catch (error) {
            next(error);
        }
    }
    static async getUserByType(req, res, next) {
        try {
            const users = await userService.getUserByType(req.params.type);
            res.status(200).json({
                success: true,
                type: req.params.type,
                data: users,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const { fullName, email, password, phone, role } = req.body;
            // ✅ Validate user role
            if (!Object.values(User_1.UserRole).includes(role)) {
                return res
                    .status(404)
                    .json({ success: false, message: "Invalid role" });
            }
            const imagePath = req.file?.path;
            const newUser = await userService.create({ fullName, email, password, phone, role }, imagePath);
            res.status(201).json({ success: true, data: newUser });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const updatedUser = await userService.update(req.params.id, req.body);
            if (!updatedUser) {
                return res
                    .status(404)
                    .json({ success: false, message: "User not found" });
            }
            res.status(200).json({ success: true, data: updatedUser });
        }
        catch (error) {
            next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const deleted = await userService.delete(req.params.id);
            if (!deleted) {
                return res
                    .status(404)
                    .json({ success: false, message: "User not found" });
            }
            res.status(204).send();
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = UserController;
//# sourceMappingURL=user.controller.js.map
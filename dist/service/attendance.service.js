"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceService = void 0;
const Attendance_1 = require("../entities/Attendance");
const data_source_1 = __importDefault(require("../config/data-source"));
class AttendanceService {
    constructor() {
        this.attendanceRepo = data_source_1.default.getRepository(Attendance_1.Attendance);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [item, total] = await this.attendanceRepo.findAndCount({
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
            const attendance = await this.attendanceRepo.findOneBy({ id });
            if (!attendance) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Attendance not found",
                };
            }
            return { success: true, data: attendance, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const attendance = this.attendanceRepo.create(data);
            const saved = await this.attendanceRepo.save(attendance);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Attendance created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async update(id, data) {
        try {
            await this.attendanceRepo.update(id, data);
            const updated = await this.attendanceRepo.findOneBy({ id });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Attendance not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Attendance updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.attendanceRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Attendance not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Attendance deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.AttendanceService = AttendanceService;
//# sourceMappingURL=attendance.service.js.map
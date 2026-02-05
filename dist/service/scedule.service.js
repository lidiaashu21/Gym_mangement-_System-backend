"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScheduleService = void 0;
const data_source_1 = __importDefault(require("../config/data-source"));
const Schedule_1 = require("../entities/Schedule");
const Trainer_1 = require("../entities/Trainer");
class ScheduleService {
    constructor() {
        this.scheduleRepo = data_source_1.default.getRepository(Schedule_1.Schedule);
        this.trainerRepo = data_source_1.default.getRepository(Trainer_1.Trainer);
    }
    async getAll(page = 1, limit = 10) {
        try {
            const [data, total] = await this.scheduleRepo.findAndCount({
                relations: ["trainer"],
                skip: (page - 1) * limit,
                take: limit,
                order: { day: "ASC" },
            });
            return {
                success: true,
                data,
                statusCode: 200,
                message: "Schedules fetched successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async getById(id) {
        try {
            const schedule = await this.scheduleRepo.findOne({
                where: { id },
                relations: ["trainer"],
            });
            if (!schedule) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Schedule not found",
                };
            }
            return { success: true, data: schedule, statusCode: 200 };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        {
            return this.createErrorResponse(400, "Trainer ID is required");
        }
        if (!data.day || !data.startTime || !data.endTime) {
            return this.createErrorResponse(400, "Day, start time, and end time are required");
        }
        try {
            // Verify trainer exists
            const trainer = await this.trainerRepo.findOne({
                where: { id: data.trainerId },
            });
            if (!trainer) {
                return this.createErrorResponse(404, `Trainer with ID ${data.trainerId} not found`);
            }
            // Validate time logic
            if (data.startTime >= data.endTime) {
                return this.createErrorResponse(400, "End time must be after start time");
            }
            // Create schedule entity with proper relations
            const schedule = new Schedule_1.Schedule();
            schedule.trainer = trainer; // ✅ Correct type
            schedule.day = data.day;
            schedule.startTime = data.startTime;
            schedule.endTime = data.endTime;
            schedule.activity = data.activity || "General Training";
            const saved = await this.scheduleRepo.save(schedule);
            return {
                success: true,
                data: saved,
                statusCode: 201,
                message: "Schedule created successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    // Helper method for consistent error responses
    createErrorResponse(statusCode, message, error) {
        return {
            success: false,
            statusCode,
            message,
            error: error?.message || message,
        };
    }
    async update(id, data) {
        try {
            await this.scheduleRepo.update(id, data);
            const updated = await this.scheduleRepo.findOne({
                where: { id },
                relations: ["trainer"],
            });
            if (!updated) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Schedule not found",
                };
            }
            return {
                success: true,
                data: updated,
                statusCode: 200,
                message: "Schedule updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.scheduleRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "Schedule not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "Schedule deleted successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
}
exports.ScheduleService = ScheduleService;
//# sourceMappingURL=scedule.service.js.map
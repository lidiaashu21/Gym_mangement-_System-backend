import AppDataSource from "../config/data-source";

import { Schedule, ScheduleDto } from "../entities/Schedule";
import { Trainer } from "../entities/Trainer";
import { ApiResponse } from "../interface/response.interface";

export class ScheduleService {
  private scheduleRepo = AppDataSource.getRepository(Schedule);
  private trainerRepo = AppDataSource.getRepository(Trainer);
  async getAll(page = 1, limit = 10): Promise<ApiResponse<Schedule[]>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async getById(id: string): Promise<ApiResponse<Schedule>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async create(data: {
    trainerId: string;
    day: string;
    startTime: string;
    endTime: string;
    activity?: string;
  }): Promise<ApiResponse<Schedule>> {
    {
      return this.createErrorResponse(400, "Trainer ID is required");
    }

    if (!data.day || !data.startTime || !data.endTime) {
      return this.createErrorResponse(
        400,
        "Day, start time, and end time are required"
      );
    }

    try {
      // Verify trainer exists
      const trainer = await this.trainerRepo.findOne({
        where: { id: data.trainerId },
      });

      if (!trainer) {
        return this.createErrorResponse(
          404,
          `Trainer with ID ${data.trainerId} not found`
        );
      }

      // Validate time logic
      if (data.startTime >= data.endTime) {
        return this.createErrorResponse(
          400,
          "End time must be after start time"
        );
      }

      // Create schedule entity with proper relations
      const schedule = new Schedule();
      schedule.trainer = trainer!; // ✅ Correct type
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  // Helper method for consistent error responses
  private createErrorResponse(
    statusCode: number,
    message: string,
    error?: any
  ): ApiResponse<any> {
    return {
      success: false,
      statusCode,
      message,
      error: error?.message || message,
    };
  }

  async update(
    id: string,
    data: Partial<Schedule>
  ): Promise<ApiResponse<Schedule>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

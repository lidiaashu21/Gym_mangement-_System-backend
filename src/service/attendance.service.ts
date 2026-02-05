import { Attendance } from "../entities/Attendance";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class AttendanceService {
  private attendanceRepo = AppDataSource.getRepository(Attendance);
  async getAll(
    page = 1,
    limit = 10
  ): Promise<
    ApiResponse<{
      item: Attendance[];
      total: number;
      page: number;
      limit: number;
    }>
  > {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async getById(id: string): Promise<ApiResponse<Attendance>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async create(data: Partial<Attendance>): Promise<ApiResponse<Attendance>> {
    try {
      const attendance = this.attendanceRepo.create(data);

      const saved = await this.attendanceRepo.save(attendance);
      return {
        success: true,
        data: saved,
        statusCode: 201,
        message: "Attendance created successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async update(
    id: string,
    data: Partial<Attendance>
  ): Promise<ApiResponse<Attendance>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async delete(id: string): Promise<ApiResponse<null>> {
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
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

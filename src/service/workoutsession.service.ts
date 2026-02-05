import { WorkoutSession } from "../entities/WorkoutSession";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";
import { W } from "typeorm";

export class WorkoutSessionService {
  private wosRepo = AppDataSource.getRepository(WorkoutSession);
  async getAll(page = 1, limit = 10): Promise<ApiResponse<WorkoutSession[]>> {
    try {
      const [data, total] = await this.wosRepo.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        relations: ["workoutPlans"],
        order: { createAt: "DESC" },
      });
      return {
        success: true,
        data,
        statusCode: 200,
      };
    } catch (error) {
      return {
        success: false,
        error,
        statusCode: 500,
      };
    }
  }
  async getById(id: string): Promise<ApiResponse<WorkoutSession>> {
    try {
      const wos = await this.wosRepo.findOne({
        where: { id },
        relations: ["workoutPlans"],
      });
      if (!wos) {
        return {
          success: false,
          statusCode: 404,
          message: "The specify workoutSeation is not found",
        };
      }
      return { success: true, data: wos, statusCode: 200 };
    } catch (error) {
      return {
        success: false,
        error,
        statusCode: 500,
      };
    }
  }
  async create(
    data: Partial<WorkoutSession>
  ): Promise<ApiResponse<WorkoutSession>> {
    try {
      const wos = await this.wosRepo.create(data);
      const save = await this.wosRepo.save(wos);
      return {
        success: true,
        data: save,
        statusCode: 201,
        message: "The workout session create sucessfully",
      };
    } catch (error) {
      return {
        success: false,
        error,
        statusCode: 500,
      };
    }
  }

  async update(
    id: string,
    data: Partial<WorkoutSession>
  ): Promise<ApiResponse<WorkoutSession>> {
    try {
      await this.wosRepo.update(id, data);
      const updatedSession = await this.wosRepo.findOne({
        where: { id },
        relations: ["workoutPlans"],
      });
      if (!updatedSession) {
        return {
          success: false,
          statusCode: 404,
          message: "The specify session  is not found",
        };
      }

      return {
        success: true,
        data: updatedSession,
        statusCode: 200,
        message: "session  updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.wosRepo.delete(id);
      if (result.affected === 0) {
        return {
          success: false,
          statusCode: 404,
          message: "Session  not found",
        };
      }

      return {
        success: true,
        statusCode: 200,
        message: "Session deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

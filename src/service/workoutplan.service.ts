import { WorkoutPlan } from "../entities/Workoutplan";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class WorkoutPlanService {
  private wopRepo = AppDataSource.getRepository(WorkoutPlan);
  async getAll(page = 1, limit = 10): Promise<ApiResponse<WorkoutPlan[]>> {
    try {
      const [data, total] = await this.wopRepo.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        relations: ["member", "trainer", "workoutSeasion"],
        order: { createAt: "ASC" },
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
  async getById(id: string): Promise<ApiResponse<WorkoutPlan>> {
    try {
      const wop = await this.wopRepo.findOne({
        where: { id },
        relations: ["member", "trainer", "workoutSeasion"],
      });
      if (!wop) {
        return {
          success: false,
          statusCode: 404,
          message: "The specify WorkoutPlan  is not found",
        };
      }
      return { success: true, data: wop, statusCode: 200 };
    } catch (error) {
      return {
        success: false,
        error,
        statusCode: 500,
      };
    }
  }
  async create(data: Partial<WorkoutPlan>): Promise<ApiResponse<WorkoutPlan>> {
    try {
      const wop = await this.wopRepo.create(data);
      const save = await this.wopRepo.save(wop);
      return {
        success: true,
        data: save,
        statusCode: 201,
        message: "The workoutPlan create sucessfully",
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
    data: Partial<WorkoutPlan>
  ): Promise<ApiResponse<WorkoutPlan>> {
    try {
      await this.wopRepo.update(id, data);
      const updatedWOP = await this.wopRepo.findOne({
        where: { id },
        relations: ["member", "trainer", "workoutSeasion"],
      });
      if (!updatedWOP) {
        return {
          success: false,
          statusCode: 404,
          message: "The specify workoutplan is not found",
        };
      }

      return {
        success: true,
        data: updatedWOP,
        statusCode: 200,
        message: "The workoutplan updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.wopRepo.delete(id);
      if (result.affected === 0) {
        return {
          success: false,
          statusCode: 404,
          message: "the  workoutplan not found",
        };
      }

      return {
        success: true,
        statusCode: 200,
        message: "workoutplan deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

import { DietPlan } from "../entities/Dietplan";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class DietPlanService {
  private dietPlanRepo = AppDataSource.getRepository(DietPlan);
  async getAll(
    page = 1,
    limit = 10
  ): Promise<
    ApiResponse<{
      item: DietPlan[];
      total: number;
      page: number;
      limit: number;
    }>
  > {
    try {
      const [item, total] = await this.dietPlanRepo.findAndCount({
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
  async getById(id: string): Promise<ApiResponse<DietPlan>> {
    try {
      const dietPlan = await this.dietPlanRepo.findOneBy({ id });
      if (!dietPlan) {
        return {
          success: false,
          statusCode: 404,
          message: "DietPlan not found",
        };
      }
      return { success: true, data: dietPlan, statusCode: 200 };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async create(data: Partial<DietPlan>): Promise<ApiResponse<DietPlan>> {
    try {
      const dietPlan = this.dietPlanRepo.create(data);

      const saved = await this.dietPlanRepo.save(dietPlan);
      return {
        success: true,
        data: saved,
        statusCode: 201,
        message: "Diet Plan created successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async update(
    id: string,
    data: Partial<DietPlan>
  ): Promise<ApiResponse<DietPlan>> {
    try {
      await this.dietPlanRepo.update(id, data);
      const updated = await this.dietPlanRepo.findOneBy({ id });

      if (!updated) {
        return {
          success: false,
          statusCode: 404,
          message: "Diet Plan not found",
        };
      }

      return {
        success: true,
        data: updated,
        statusCode: 200,
        message: "Diet Plan updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.dietPlanRepo.delete(id);
      if (result.affected === 0) {
        return {
          success: false,
          statusCode: 404,
          message: "Diet Plan not found",
        };
      }

      return {
        success: true,
        statusCode: 200,
        message: "Diet Plan deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

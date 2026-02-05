import { DietItem } from "../entities/Dietitem";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class DietItemService {
  private dietItemRepo = AppDataSource.getRepository(DietItem);
  async getAll(
    page = 1,
    limit = 10
  ): Promise<
    ApiResponse<{
      item: DietItem[];
      total: number;
      page: number;
      limit: number;
    }>
  > {
    try {
      const [item, total] = await this.dietItemRepo.findAndCount({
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
  async getById(id: string): Promise<ApiResponse<DietItem>> {
    try {
      const dietItem = await this.dietItemRepo.findOneBy({ id });
      if (!dietItem) {
        return {
          success: false,
          statusCode: 404,
          message: "Diet Item not found",
        };
      }
      return { success: true, data: dietItem, statusCode: 200 };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async create(data: Partial<DietItem>): Promise<ApiResponse<DietItem>> {
    try {
      const dietItem = this.dietItemRepo.create(data); // <-- fix here

      const saved = await this.dietItemRepo.save(dietItem);
      return {
        success: true,
        data: saved,
        statusCode: 201,
        message: "Diet Item created successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async update(
    id: string,
    data: Partial<DietItem>
  ): Promise<ApiResponse<DietItem>> {
    try {
      await this.dietItemRepo.update(id, data);
      const updated = await this.dietItemRepo.findOneBy({ id });

      if (!updated) {
        return {
          success: false,
          statusCode: 404,
          message: "Diet Item not found",
        };
      }

      return {
        success: true,
        data: updated,
        statusCode: 200,
        message: "Diet Item updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.dietItemRepo.delete(id);
      if (result.affected === 0) {
        return {
          success: false,
          statusCode: 404,
          message: "Diet Item not found",
        };
      }

      return {
        success: true,
        statusCode: 200,
        message: "Diet Item deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

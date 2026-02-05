import { Equipment } from "../entities/Equipment";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class EquipmentService {
  private equipmentRepo = AppDataSource.getRepository(Equipment);
  async getAll(
    page = 1,
    limit = 10
  ): Promise<
    ApiResponse<{
      item: Equipment[];
      total: number;
      page: number;
      limit: number;
    }>
  > {
    try {
      const [item, total] = await this.equipmentRepo.findAndCount({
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
  async getById(id: string): Promise<ApiResponse<Equipment>> {
    try {
      const equipment = await this.equipmentRepo.findOneBy({ id });
      if (!equipment) {
        return {
          success: false,
          statusCode: 404,
          message: "Equipment not found",
        };
      }
      return { success: true, data: equipment, statusCode: 200 };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
  async create(
    data: Partial<Equipment>,
    imagePath?: string
  ): Promise<ApiResponse<Equipment>> {
    try {
      const equipment = this.equipmentRepo.create({
        ...data,
        imagePath,
      });

      const saved = await this.equipmentRepo.save(equipment);
      return {
        success: true,
        data: saved,
        statusCode: 201,
        message: "Equipment created successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async update(
    id: string,
    data: Partial<Equipment>
  ): Promise<ApiResponse<Equipment>> {
    try {
      await this.equipmentRepo.update(id, data);
      const updated = await this.equipmentRepo.findOneBy({ id });

      if (!updated) {
        return {
          success: false,
          statusCode: 404,
          message: "Equipment not found",
        };
      }

      return {
        success: true,
        data: updated,
        statusCode: 200,
        message: "Equipment updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.equipmentRepo.delete(id);
      if (result.affected === 0) {
        return {
          success: false,
          statusCode: 404,
          message: "Equipment not found",
        };
      }

      return {
        success: true,
        statusCode: 200,
        message: "Equipment deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

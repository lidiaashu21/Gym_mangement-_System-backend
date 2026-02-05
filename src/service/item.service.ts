import { Item } from "../entities/Item";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class ItemService {
  private itemRepo = AppDataSource.getRepository(Item);
  async getAll(
    page = 1,
    limit = 10
  ): Promise<
    ApiResponse<{ item: Item[]; total: number; page: number; limit: number }>
  > {
    try {
      const [item, total] = await this.itemRepo.findAndCount({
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
  async getById(id: string): Promise<ApiResponse<Item>> {
    try {
      const item = await this.itemRepo.findOneBy({ id });
      if (!item) {
        return { success: false, statusCode: 404, message: "Item not found" };
      }
      return { success: true, data: item, statusCode: 200 };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async create(
    data: Partial<Item>,
    imagePath?: string
  ): Promise<ApiResponse<Item>> {
    try {
      const item = this.itemRepo.create({
        ...data,
        imagePath,
      });

      const saved = await this.itemRepo.save(item);
      return {
        success: true,
        data: saved,
        statusCode: 201,
        message: "Item created successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async update(id: string, data: Partial<Item>): Promise<ApiResponse<Item>> {
    try {
      await this.itemRepo.update(id, data);
      const updated = await this.itemRepo.findOneBy({ id });

      if (!updated) {
        return { success: false, statusCode: 404, message: "Item not found" };
      }

      return {
        success: true,
        data: updated,
        statusCode: 200,
        message: "Item updated successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }

  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const result = await this.itemRepo.delete(id);
      if (result.affected === 0) {
        return { success: false, statusCode: 404, message: "Item not found" };
      }

      return {
        success: true,
        statusCode: 200,
        message: "Item deleted successfully",
      };
    } catch (error) {
      return { success: false, error, statusCode: 500 };
    }
  }
}

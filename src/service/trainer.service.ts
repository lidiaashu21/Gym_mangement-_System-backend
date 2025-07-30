import { Trainer } from "../entity/Trainer";
import { ApiResponse } from "../interfce/response.interface";
import AppDataSource from "../config/data-source";
import { promises } from "dns";
export class TrainerService {
  private trainerRepo = AppDataSource.getRepository(Trainer);
  async getAll(page = 1, limit = 10): Promise<ApiResponse<Trainer[]>> {
    try {
      const [data, total] = await this.trainerRepo.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        relations: ["workoutPlans", "dietPlans", "schedules"],
        order: { createdAt: "DESC" },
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
  async getById(id: string): Promise<ApiResponse<Trainer>> {
    try {
      const trainer = await this.trainerRepo.findOne({
        where: { id },
        relation: ["workoutPlans", "dietPlans", "schedules"],
      });
      if (!trainer) {
        return {
          sucess: false,
          statusCode: 404,
          message: "The specify Trainer is not found",
        };
      }
      return { sucess: true, data: trainer, statusCode: 200 };
    } catch (error) {
      return {
        success: false,
        error,
        statusCode: 500,
      };
    }
  }
  async create(data:Partial<Trainer>):Promise<ApiResponse<Trainer>>{
    try{
      
    }
  }
}

import { Request, Response, NextFunction } from "express";
import { DietItemService } from "../service/diet-item.service";
const dietItemService = new DietItemService();

export class DietItemController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await dietItemService.getAll(page, limit);
      res.status(200).json({
        success: true,
        page,
        limit,
        data: result.data,
      });
    } catch (error) {
      next(error); // Delegate error handling to centralized middleware
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const dietItem = await dietItemService.getById(req.params.id);

      if (!dietItem) {
        return res
          .status(404)
          .json({ success: false, message: "Diet-item not found" });
      }

      res.status(200).json({ success: true, data: dietItem });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { id, foodName, quantity, time, dietPlan } = req.body;

      const newDietItem = await dietItemService.create({
        id,
        foodName,
        quantity,
        time,
        dietPlan,
        
      });

      res.status(201).json({ success: true, data: newDietItem });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedDietItem = await dietItemService.update(
        req.params.id,
        req.body
      );

      if (!updatedDietItem) {
        return res
          .status(404)
          .json({ success: false, message: "Diet-Item not found" });
      }

      res.status(200).json({ success: true, data: updatedDietItem });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await dietItemService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "Diet-item not found" });
      }

      res.status(204).send(); // No Content
    } catch (error) {
      next(error);
    }
  }
}

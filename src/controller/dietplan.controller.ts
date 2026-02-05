import { Request, Response, NextFunction } from "express";
import { DietPlanService } from "../service/dietplan.service";
const dietPlanService = new DietPlanService();

export class DietPlanController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await dietPlanService.getAll(page, limit);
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
      const dietPlan = await dietPlanService.getById(req.params.id);

      if (!dietPlan) {
        return res
          .status(404)
          .json({ success: false, message: "Attendance not found" });
      }

      res.status(200).json({ success: true, data: dietPlan });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const newDietplan = await dietPlanService.create(req.body);
      res.status(201).json({ success: true, data: newDietplan });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedDietplan = await dietPlanService.update(
        req.params.id,
        req.body
      );

      if (!updatedDietplan) {
        return res
          .status(404)
          .json({ success: false, message: "Attendance not found" });
      }

      res.status(200).json({ success: true, data: updatedDietplan });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await dietPlanService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "Dietplan not found" });
      }

      res.status(204).send(); // No Content
    } catch (error) {
      next(error);
    }
  }
}

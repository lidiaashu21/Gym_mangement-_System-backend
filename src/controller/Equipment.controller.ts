import { Request, Response, NextFunction } from "express";
import { EquipmentService } from "../service/Equipment.service";
const equipmentService = new EquipmentService();

export class EquipmentController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await equipmentService.getAll(page, limit);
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
      const equipment = await equipmentService.getById(req.params.id);

      if (!equipment) {
        return res
          .status(404)
          .json({ success: false, message: "Equipment not found" });
      }

      res.status(200).json({ success: true, data: equipment });
    } catch (error) {
      next(error);
    }
  }
  static async create(req: Request, res: Response, next: NextFunction) {
    console.log("", req.body);
    try {
      const { name, description, quantity, location } = req.body;

      const imagePath = req.file?.path;

      const newEquipment = await equipmentService.create({
        name,
        description,
        quantity,
        location,
      });

      res.status(201).json({ success: true, data: newEquipment });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedEquipment = await equipmentService.update(
        req.params.id,
        req.body
      );

      if (!updatedEquipment) {
        return res
          .status(404)
          .json({ success: false, message: "Equipment not found" });
      }

      res.status(200).json({ success: true, data: updatedEquipment });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await equipmentService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "Equipment  not found" });
      }

      res.status(204).send(); // No Content
    } catch (error) {
      next(error);
    }
  }
}

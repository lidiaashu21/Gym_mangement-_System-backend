import { Request, Response, NextFunction } from "express";
import { ItemService } from "../service/item.service";
const itemService = new ItemService();

export class ItemController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await itemService.getAll(page, limit);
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
      const item = await itemService.getById(req.params.id);

      if (!item) {
        return res
          .status(404)
          .json({ success: false, message: "Item not found" });
      }

      res.status(200).json({ success: true, data: item });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    console.log("MM");
    try {
      const { name, description, category, isAvailable } = req.body;

      const newItem = await itemService.create({
        name,
        description,
        category,
        isAvailable,
      });

      res.status(201).json({ success: true, data: newItem });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedItem = await itemService.update(req.params.id, req.body);

      if (!updatedItem) {
        return res
          .status(404)
          .json({ success: false, message: "Item not found" });
      }

      res.status(200).json({ success: true, data: updatedItem });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await itemService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "Item not found" });
      }

      res.status(204).send(); // No Content
    } catch (error) {
      next(error);
    }
  }
}

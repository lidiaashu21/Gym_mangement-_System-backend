import { Request, Response, NextFunction } from "express";
import { PaymentService } from "../service/payment.service";
const payment = new PaymentService();
export class PaymentController {
  static async getAll(req: Request, res: Response) {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const result = await payment.getAll(page, limit);
    res.status(result.statusCode || 500).json(result);
  }

  static async getById(req: Request, res: Response) {
    const result = await payment.getById(req.params.id);
    res.status(result.statusCode || 500).json(result);
  }

  static async create(req: Request, res: Response) {
    const result = await payment.create(req.body);
    res.status(result.statusCode || 500).json(result);
  }

  static async update(req: Request, res: Response) {
    const result = await payment.update(req.params.id, req.body);
    res.status(result.statusCode || 500).json(result);
  }

  static async delete(req: Request, res: Response) {
    const result = await payment.delete(req.params.id);
    res.status(result.statusCode || 500).json(result);
  }
}

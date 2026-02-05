import { Request, Response, NextFunction } from "express";
import { MemberService } from "../service/member.service";

const memberService = new MemberService();

export class MemberController {
  // ------------------- GET ALL MEMBERS -------------------
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await memberService.getAll(page, limit);

      res.status(result.statusCode).json({
        success: result.success,
        message: result.message,
        page,
        limit,
        total: result.success ? result.data.length : 0,
        data: result.data || [],
      });
    } catch (error) {
      next(error);
    }
  }

  // ------------------- GET MEMBER BY ID -------------------
  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await memberService.getById(req.params.id);

      res.status(result.statusCode).json({
        success: result.success,
        message: result.message,
        data: result.data || null,
      });
    } catch (error) {
      next(error);
    }
  }

  // ------------------- CREATE MEMBER -------------------
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        fullName,
        email,
        password,
        phone,
        Gender,
        Height,
        Weight,
        goal,
        dateOfBirth,
      } = req.body;

      const result = await memberService.create({
        fullName,
        email,
        password,
        phone,
        Gender,
        Height,
        Weight,
        goal,
        dateOfBirth,
      });

      res.status(result.statusCode).json({
        success: result.success,
        message: result.message,
        data: result.data || null,
      });
    } catch (error) {
      next(error);
    }
  }

  // ------------------- UPDATE MEMBER -------------------
  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await memberService.update(req.params.id, req.body);

      res.status(result.statusCode).json({
        success: result.success,
        message: result.message,
        data: result.data || null,
      });
    } catch (error) {
      next(error);
    }
  }

  // ------------------- DELETE MEMBER -------------------
  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await memberService.delete(req.params.id);

      res.status(result.statusCode).json({
        success: result.success,
        message: result.message,
        data: null,
      });
    } catch (error) {
      next(error);
    }
  }
}

import { Request, Response, NextFunction } from "express";
import { UserService } from "../service/User.service";
import { UserRole } from "../entities/User";
const userService = new UserService();

export default class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await userService.getAll(page, limit);
      console.log(result.data);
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
      const user = await userService.getById(req.params.id);

      if (!user) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }
      console.log(user);

      res.status(200).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  static async getUserByType(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.getUserByType(req.params.type);

      res.status(200).json({
        success: true,
        type: req.params.type,
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { fullName, email, password, phone, role } = req.body;

      // ✅ Validate user role
      if (!Object.values(UserRole).includes(role)) {
        return res
          .status(404)
          .json({ success: false, message: "Invalid role" });
      }

      const imagePath = req.file?.path;

      const newUser = await userService.create(
        { fullName, email, password, phone, role },
        imagePath
      );

      res.status(201).json({ success: true, data: newUser });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedUser = await userService.update(req.params.id, req.body);

      if (!updatedUser) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      res.status(200).json({ success: true, data: updatedUser });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await userService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "User not found" });
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

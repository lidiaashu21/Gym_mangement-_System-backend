import { Request, Response, NextFunction } from "express";
import { AttendanceService } from "../service/attendance.service";
const attendanceService = new AttendanceService();

export class AttendanceController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await attendanceService.getAll(page, limit);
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
      const attendance = await attendanceService.getById(req.params.id);

      if (!attendance) {
        return res
          .status(404)
          .json({ success: false, message: "Attendance not found" });
      }

      res.status(200).json({ success: true, data: attendance });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { member, date, checkInTime, checkOutTime } = req.body;

      const newAttendance = await attendanceService.create({
        date,
        member,

        checkInTime,
        checkOutTime,
      });
      res.status(201).json({ success: true, data: newAttendance });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedAttendance = await attendanceService.update(
        req.params.id,
        req.body
      );

      if (!updatedAttendance) {
        return res
          .status(404)
          .json({ success: false, message: "Attendance not found" });
      }

      res.status(200).json({ success: true, data: updatedAttendance });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await attendanceService.delete(req.params.id);

      if (!deleted) {
        return res
          .status(404)
          .json({ success: false, message: "Attendence not found" });
      }

      res.status(204).send(); // No Content
    } catch (error) {
      next(error);
    }
  }
}

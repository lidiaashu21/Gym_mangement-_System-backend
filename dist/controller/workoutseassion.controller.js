"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutSessionController = void 0;
const workoutsession_service_1 = require("../service/workoutsession.service");
const service = new workoutsession_service_1.WorkoutSessionService();
class WorkoutSessionController {
    static async create(req, res) {
        try {
            const result = await service.create(req.body);
            res.status(201).json({ success: true, data: result });
        }
        catch (error) {
            res.status(400).json({ success: false, error });
        }
    }
    static async findAll(req, res) {
        try {
            const sessions = await service.getAll();
            res.json({ success: true, data: sessions });
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
    static async findOne(req, res) {
        try {
            const session = await service.getById(req.params.id);
            if (!session)
                return res.status(404).json({ success: false, message: "Not found" });
            res.json({ success: true, data: session });
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
    static async update(req, res) {
        try {
            const updated = await service.update(req.params.id, req.body);
            if (!updated)
                return res.status(404).json({ success: false, message: "Not found" });
            res.json({ success: true, data: updated });
        }
        catch (error) {
            res.status(400).json({ success: false, error });
        }
    }
    static async remove(req, res) {
        try {
            const deleted = await service.delete(req.params.id);
            if (!deleted)
                return res.status(404).json({ success: false, message: "Not found" });
            res.json({ success: true, message: "Deleted successfully" });
        }
        catch (error) {
            res.status(500).json({ success: false, error });
        }
    }
}
exports.WorkoutSessionController = WorkoutSessionController;
//# sourceMappingURL=workoutseassion.controller.js.map
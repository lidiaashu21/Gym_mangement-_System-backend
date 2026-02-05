"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberController = void 0;
const member_service_1 = require("../service/member.service");
const memberService = new member_service_1.MemberService();
class MemberController {
    static async getAll(req, res, next) {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const result = await memberService.getAll(page, limit);
            res.status(200).json({
                success: true,
                page,
                limit,
                data: result.data,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const member = await memberService.getById(req.params.id);
            if (!member) {
                return res
                    .status(404)
                    .json({ success: false, message: "Member not found" });
            }
            res.status(200).json({ success: true, data: member });
        }
        catch (error) {
            next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const { fullName, email, password, phone, Gender, Height, Weight, goal, dateOfBirth, } = req.body;
            const newMember = await memberService.create({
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
            res.status(201).json({ success: true, data: newMember });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const updatedMember = await memberService.update(req.params.id, req.body);
            if (!updatedMember) {
                return res
                    .status(404)
                    .json({ success: false, message: "Member not found" });
            }
            res.status(200).json({ success: true, data: updatedMember });
        }
        catch (error) {
            next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const deleted = await memberService.delete(req.params.id);
            if (!deleted) {
                return res
                    .status(404)
                    .json({ success: false, message: "Member not found" });
            }
            res.status(204).send();
        }
        catch (error) {
            next(error);
        }
    }
}
exports.MemberController = MemberController;
//# sourceMappingURL=member.controller.js.map
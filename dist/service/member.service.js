"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberService = void 0;
const Member_1 = require("../entities/Member");
const data_source_1 = __importDefault(require("../config/data-source"));
class MemberService {
    constructor() {
        this.memberRepo = data_source_1.default.getRepository(Member_1.Member);
    }
    async getAll(page, limit) {
        try {
            const [data, total] = await this.memberRepo.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
                relations: [
                    "Subscriptions",
                    "Attendances",
                    "Workoutplans",
                    "Dietplans",
                ],
                order: { createAt: "DESC" },
            });
            return {
                success: true,
                data,
                statusCode: 200,
                message: "Member fatch successfully",
            };
        }
        catch (error) {
            return {
                success: false,
                error,
                statusCode: 500,
            };
        }
    }
    async getById(id) {
        try {
            const member = await this.memberRepo.findOne({
                where: { id: id.toString() },
                relations: [
                    "Subscriptions",
                    "Attendances",
                    "Workoutplans",
                    "Dietplans",
                ],
            });
            if (!member) {
                return {
                    success: false,
                    statusCode: 404,
                    message: " The wented  Member is not found",
                };
            }
            return {
                success: true,
                statusCode: 200,
                data: member,
                message: "The Member fatch successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async create(data) {
        try {
            const member = await this.memberRepo.create(data);
            const save = await this.memberRepo.save(member);
            return {
                success: true,
                data: save,
                statusCode: 201,
                message: "The Member are create successfully",
            };
        }
        catch (error) {
            return {
                success: true,
                error,
                statusCode: 500,
            };
        }
    }
    async update(id, data) {
        try {
            await this.memberRepo.update(id, data);
            const updatedMember = await this.memberRepo.findOneBy({
                id,
            });
            if (!updatedMember) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "The Member that update is not found",
                };
            }
            return {
                success: true,
                data: updatedMember,
                statusCode: 200,
                message: "The Member are updated successfully",
            };
        }
        catch (error) {
            return { success: false, error, statusCode: 500 };
        }
    }
    async delete(id) {
        try {
            const result = await this.memberRepo.delete(id);
            if (result.affected === 0) {
                return {
                    success: false,
                    statusCode: 404,
                    message: "The Member is not deleted",
                };
            }
            return {
                success: true,
                statusCode: 200,
                message: "The Member is deleted successfully",
            };
        }
        catch (error) {
            return {
                success: false,
                error,
                statusCode: 500,
            };
        }
    }
}
exports.MemberService = MemberService;
//# sourceMappingURL=member.service.js.map
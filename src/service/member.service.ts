import { Member, UserGender } from "../entities/Member";
import { User, UserRole } from "../entities/User";
import { ApiResponse } from "../interface/response.interface";
import AppDataSource from "../config/data-source";

export class MemberService {
  private memberRepo = AppDataSource.getRepository(Member);
  private userRepo = AppDataSource.getRepository(User);

  // ------------------- GET ALL MEMBERS -------------------
  async getAll(page: number, limit: number): Promise<ApiResponse<any[]>> {
    try {
      const [members, total] = await this.memberRepo.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        relations: [
          "user",
          "subscription",
          "attendance",
          "workoutplans",
          "dietplans",
        ],
        order: { createAt: "DESC" },
      });

      const data = members.map((m) => ({
        id: m.id,
        fullName: m.user.fullName,
        email: m.user.email,
        phone: m.user.phone,
        Gender: m.Gender,
        Height: m.Height,
        Weight: m.Weight,
        goal: m.goal,
        dateOfBirth: m.dateOfBirth,
      }));

      return {
        success: true,
        data,
        statusCode: 200,
        message: "Members fetched successfully",
      };
    } catch (error) {
      console.error("GET ALL MEMBERS ERROR:", error);
      return { success: false, error, statusCode: 500 };
    }
  }

  // ------------------- GET MEMBER BY ID -------------------
  async getById(id: string): Promise<ApiResponse<any>> {
    try {
      const member = await this.memberRepo.findOne({
        where: { id },
        relations: [
          "user",
          "subscription",
          "attendance",
          "workoutplans",
          "dietplans",
        ],
      });

      if (!member)
        return { success: false, statusCode: 404, message: "Member not found" };

      const data = {
        id: member.id,
        fullName: member.user.fullName,
        email: member.user.email,
        phone: member.user.phone,
        Gender: member.Gender,
        Height: member.Height,
        Weight: member.Weight,
        goal: member.goal,
        dateOfBirth: member.dateOfBirth,
      };

      return {
        success: true,
        data,
        statusCode: 200,
        message: "Member fetched successfully",
      };
    } catch (error) {
      console.error("GET MEMBER BY ID ERROR:", error);
      return { success: false, error, statusCode: 500 };
    }
  }

  // ------------------- CREATE MEMBER -------------------
  async create(
    data: Partial<Member> & {
      fullName: string;
      email: string;
      password: string;
      phone: string;
    }
  ): Promise<ApiResponse<any>> {
    try {
      // Check if email already exists
      const existingUser = await this.userRepo.findOne({
        where: { email: data.email },
      });
      if (existingUser)
        return {
          success: false,
          statusCode: 400,
          message: "Email already exists",
        };

      // Create User
      const user = this.userRepo.create({
        fullName: data.fullName,
        email: data.email,
        password: data.password, // ⚠️ Hash in production!
        phone: data.phone,
        role: UserRole.MEMBER,
      });
      await this.userRepo.save(user);

      // Create Member linked to User
      const member = this.memberRepo.create({
        user,
        Gender: data.Gender,
        Height: data.Height,
        Weight: data.Weight,
        goal: data.goal,
        dateOfBirth: data.dateOfBirth,
      });

      const savedMember = await this.memberRepo.save(member);

      return {
        success: true,
        data: {
          id: savedMember.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          Gender: savedMember.Gender,
          Height: savedMember.Height,
          Weight: savedMember.Weight,
          goal: savedMember.goal,
          dateOfBirth: savedMember.dateOfBirth,
        },
        statusCode: 201,
        message: "Member created successfully",
      };
    } catch (error) {
      console.error("CREATE MEMBER ERROR:", error);
      return { success: false, error, statusCode: 500 };
    }
  }

  // ------------------- UPDATE MEMBER -------------------
  async update(
    id: string,
    data: Partial<Member> & Partial<User>
  ): Promise<ApiResponse<any>> {
    try {
      const member = await this.memberRepo.findOne({
        where: { id },
        relations: ["user"],
      });
      if (!member)
        return { success: false, statusCode: 404, message: "Member not found" };

      // Update Member fields
      member.Gender = data.Gender ?? member.Gender;
      member.Height = data.Height ?? member.Height;
      member.Weight = data.Weight ?? member.Weight;
      member.goal = data.goal ?? member.goal;
      member.dateOfBirth = data.dateOfBirth ?? member.dateOfBirth;

      // Update User fields
      member.user.fullName = data.fullName ?? member.user.fullName;
      member.user.email = data.email ?? member.user.email;
      member.user.password = data.password ?? member.user.password;
      member.user.phone = data.phone ?? member.user.phone;

      await this.userRepo.save(member.user);
      const updatedMember = await this.memberRepo.save(member);

      return {
        success: true,
        data: {
          id: updatedMember.id,
          fullName: updatedMember.user.fullName,
          email: updatedMember.user.email,
          phone: updatedMember.user.phone,
          Gender: updatedMember.Gender,
          Height: updatedMember.Height,
          Weight: updatedMember.Weight,
          goal: updatedMember.goal,
          dateOfBirth: updatedMember.dateOfBirth,
        },
        statusCode: 200,
        message: "Member updated successfully",
      };
    } catch (error) {
      console.error("UPDATE MEMBER ERROR:", error);
      return { success: false, error, statusCode: 500 };
    }
  }

  // ------------------- DELETE MEMBER -------------------
  async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const member = await this.memberRepo.findOne({
        where: { id },
        relations: ["user"],
      });
      if (!member)
        return { success: false, statusCode: 404, message: "Member not found" };

      await this.memberRepo.delete(id); // Delete Member
      await this.userRepo.delete(member.user.id); // Delete linked User

      return {
        success: true,
        statusCode: 200,
        message: "Member deleted successfully",
      };
    } catch (error) {
      console.error("DELETE MEMBER ERROR:", error);
      return { success: false, error, statusCode: 500 };
    }
  }
}

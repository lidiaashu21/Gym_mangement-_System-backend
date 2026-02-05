// src/services/authService.ts
import jwt, { Secret, SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";
import { User } from "../entities/User";
import AppDataSource from "../config/data-source";

// Repository for User entity
const userRepo = AppDataSource.getRepository(User);

export const LoginService = async (email: string, password: string) => {
  // 1️⃣ Find user by email
  const user = await userRepo.findOne({ where: { email } });
  if (!user) throw new Error("User not found");

  // 2️⃣ Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid password");

  // 3️⃣ Ensure secret key exists
  const secret: Secret = process.env.JWT_SECRET as Secret;
  if (!secret) throw new Error("JWT secret is not defined");

  // 4️⃣ Ensure expiry is valid
  const expiresIn: SignOptions["expiresIn"] =
    (process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]) || "1h";

  // 5️⃣ Create JWT
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role }, // payload
    secret, // secret key
    { expiresIn } // SignOptions
  );

  // 6️⃣ Return token + user (without password for safety)
  const { password: _, ...safeUser } = user;

  return { token, user: safeUser };
};

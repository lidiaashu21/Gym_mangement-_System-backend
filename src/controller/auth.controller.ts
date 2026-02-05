// src/controllers/authController.ts
import { Request, Response } from "express";
import { LoginService } from "../service/auth.service";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await LoginService(email, password);

    return res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error: any) {
    return res.status(400).json({ message: error.message || "Login failed" });
  }
};

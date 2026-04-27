import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["STUDENT", "FACULTY", "ADMIN"]),
  profileData: z.object({}).passthrough(), // flexible for different profiles
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const validated = registerSchema.parse(req.body);
      const user = await authService.register(validated);
      res.status(201).json({ message: "User registered successfully", user });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const result = await authService.login(email, password);

      // Set refresh token as httpOnly cookie (secure)
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json({ accessToken: result.accessToken, user: result.user });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  },

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken)
      return res.status(401).json({ error: "No refresh token" });

    try {
      const newAccessToken = await authService.refreshToken(refreshToken);
      res.json({ accessToken: newAccessToken });
    } catch (error) {
      res.status(401).json({ error: "Invalid refresh token" });
    }
  },

  async logout(req: Request, res: Response) {
    res.clearCookie("refreshToken");
    res.json({ message: "Logged out successfully" });
  },
};

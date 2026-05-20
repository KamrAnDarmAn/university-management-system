import { Request, Response } from "express-serve-static-core";
import { authService } from "../services/auth.service";
import { z } from "zod";
import {loginSchema,registerSchema} from '../validation/index.ts'


interface ResponseScheme {
  success: boolean;
  message: string;
  user?: any | null;
  error?: string | null;
}

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const validated = registerSchema.parse(req.body);

      const user = await authService.register(validated);
      const {password, ...data} = user;
      res.status(201).json({ message: "User registered successfully", data });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async login(
    req: Request<any, any, z.infer<typeof loginSchema>>,
    res: Response<ResponseScheme>,
  ) {
    try {
      const validate = loginSchema.safeParse(req.body);
      if (!validate.success) {
        const errorMessages = validate.error.issues
          .map((issue) => issue.message)
          .join(", ");

        return res.status(400).json({
          success: false,
          message: "Validation failed",
          user: null,
          error: errorMessages,
        });
      }

      const result = await authService.login(
        validate.data.id,
        validate.data.password,
        validate.data.role,
      );

      // Set refresh token as httpOnly cookie (secure)
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json({
        success: true,
        message: "User logged in successfully",
        user: result.user,
        error: null,
      });
    } catch (error: any) {
      res.status(401).json({
        success: false,
        message: "",
        user: null,
        error: error.message,
      });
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

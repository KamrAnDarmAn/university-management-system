import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { authenticate } from "@/middleware/auth.middleware";
import {Request, Response} from "express";
import {prisma} from "../lib/prisma";


const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh", authController.refresh);
router.get('/get-users', async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({include: {
    admin: true
    }});
  res.status(200).json(users);
})

// router.post("/logout", authenticate, authController.logout);

export default router;

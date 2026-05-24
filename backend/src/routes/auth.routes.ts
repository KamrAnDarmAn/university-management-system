import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { prisma } from "../lib/prisma.ts";

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authenticate as any, authController.logout);

router.get("/get-data", async (req, res) => {
  const users = await prisma.user.findMany();
  const admins = await prisma.admin.findMany();
  const faculties = await prisma.faculty.findMany();
  const department = await prisma.department.findMany();
  const courses = await prisma.course.findMany();
  const students = await prisma.student.findMany();
  // await prisma.user.deleteMany()
  // await prisma.admin.deleteMany()

  res
    .status(200)
    .json({ users, admins, faculties, department, courses, students });
});
export default router;

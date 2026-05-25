import { Router } from "express";
import { getFacultyDashboard } from "../controllers/faculty.controller";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/dashboard/:facultyId", getFacultyDashboard);

router.get("/courses", async (req, res) => {
  const { facultyId } = req.query as any;
  try {
    const courses = await prisma.course.findMany({
      where: {
        facultyId,
      },
    });

    res.status(200).json({
      success: true,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Unexpected error." });
  }
});

export default router;

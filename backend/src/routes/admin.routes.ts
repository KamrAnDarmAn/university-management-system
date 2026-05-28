import { prisma } from "../lib/prisma";
import {
  departmentStats,
  getFacultyBreakdown,
  getFinanceBreakdown,
  getRecentActivities,
  listFaculty,
  listStudents,
  universtyStats,
} from "../controllers/admin.controller";
import { Router } from "express";

const router = Router();

router.get("/university-stats", universtyStats);
router.get("/department-stats", departmentStats);
router.get("/faculty-breakdown", getFacultyBreakdown);
router.get("/finance-breakdown", getFinanceBreakdown);
router.get("/recent-activities", getRecentActivities);
router.get("/students", listStudents);
router.get("/faculty", listFaculty);

export default router;

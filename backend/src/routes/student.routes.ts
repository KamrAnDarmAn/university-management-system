import { Router } from "express";
import {
  getStudentDashboard,
  getStudentDetail,
  setStudentActive,
} from "../controllers/student.controller";

const router = Router();

router.get("/dashboard/:studentId", getStudentDashboard);
router.get("/:id/detail", getStudentDetail);
router.patch("/:id/status", setStudentActive);

export default router;

import { Router } from "express";
import { getStudentDashboard } from "../controllers/student.controller";

const router = Router();

router.get("/dashboard/:studentId", getStudentDashboard);

export default router;

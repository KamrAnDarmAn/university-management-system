import { Router } from "express";
import { getFacultyDashboard } from "../controllers/faculty.controller";

const router = Router();

router.get("/dashboard/:facultyId", getFacultyDashboard);

export default router;

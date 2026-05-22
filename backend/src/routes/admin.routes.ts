import {
  departmentStats,
  universtyStats,
} from "../controllers/admin.controller";
import { Router } from "express";

const router = Router();

router.get("/university-stats", universtyStats);
router.get("/department-stats", departmentStats);
export default router;

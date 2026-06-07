import { Request, Router } from "express";
import { PaymentStatus, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import {
  deleteAssignment,
  deleteCourse,
  deleteEnrollment,
  getCourseById,
  updateCourse,
} from "../controllers/course.controller";
import { getFacultyDetail } from "../controllers/faculty.controller";
import {
  getStudentDetail,
  setStudentActive,
} from "../controllers/student.controller";

const router = Router();

router.get("/departments", async (_req, res) => {
  try {
    const departments = await prisma.department.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, code: true },
    });
    res.json({ success: true, data: departments });
  } catch (error: unknown) {
    res.status(500).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to fetch departments",
    });
  }
});

router.get("/students", async (_req, res) => {
  try {
    const students = await prisma.student.findMany({
      orderBy: { fullName: "asc" },
      select: {
        id: true,
        fullName: true,
        studentId: true,
        departmentId: true,
        currentSemester: true,
      },
    });
    res.json({ success: true, data: students });
  } catch (error: unknown) {
    res.status(500).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to fetch students",
    });
  }
});

router.get("/faculty", async (_req, res) => {
  try {
    const faculty = await prisma.faculty.findMany({
      orderBy: { fullName: "asc" },
      select: {
        id: true,
        fullName: true,
        employeeId: true,
        departmentId: true,
        jobTitle: true,
      },
    });
    res.json({ success: true, data: faculty });
  } catch (error: unknown) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch faculty",
    });
  }
});

router.get("/courses/:id", getCourseById);
router.patch("/courses/:id", updateCourse);
router.delete("/courses/:id", deleteCourse);
router.delete("/enrollments/:id", deleteEnrollment);
router.delete("/assignments/:id", deleteAssignment);

router.get("/students/:id/detail", getStudentDetail);
router.patch("/students/:id/status", setStudentActive);

router.get("/faculty/:id/detail", getFacultyDetail);

router.get("/courses", async (req, res) => {
  try {
    const facultyId = req.query.facultyId as string | undefined;
    const courses = await prisma.course.findMany({
      where: facultyId ? { facultyId } : undefined,
      orderBy: { code: "asc" },
      select: {
        id: true,
        code: true,
        name: true,
        credits: true,
        semester: true,
        facultyId: true,
        departmentId: true,
      },
    });
    res.json({ success: true, data: courses });
  } catch (error: unknown) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch courses",
    });
  }
});

router.patch("/students/:id", async (req, res) => {
  try {
    const {
      fullName,
      phone,
      address,
      dateOfBirth,
      profilePicture,
      departmentId,
    } = req.body;
    const student = await prisma.student.update({
      where: { id: req.params.id },
      data: {
        ...(fullName !== undefined && { fullName }),
        ...(phone !== undefined && { phone }),
        ...(address !== undefined && { address }),
        ...(profilePicture !== undefined && { profilePicture }),
        ...(departmentId !== undefined && {
          departmentId: departmentId || null,
        }),
        ...(dateOfBirth !== undefined && {
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        }),
      },
    });
    res.json({ success: true, data: student });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to update student",
    });
  }
});

interface CourseBody {
  code: string;
  name: string;
  credits: number;
  semester: string;
  schedule: string;
  description: string | null;
  facultyId: string;
  departmentId: string;
}

router.post("/courses", async (req: Request<{}, {}, CourseBody>, res) => {
  try {
    const {
      code,
      name,
      credits,
      semester,
      schedule,
      description,
      facultyId,
      departmentId,
    } = req.body;
    const course = await prisma.course.create({
      data: {
        code,
        name,
        credits,
        semester,
        schedule,
        description,
        facultyId,
        departmentId,
      },
    });
    res.status(201).json({ success: true, data: course });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to create course",
    });
  }
});

router.post("/enrollments", async (req, res) => {
  try {
    const enrollment = await prisma.enrollment.create({ data: req.body });
    res.status(201).json({ success: true, data: enrollment });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create enrollment",
    });
  }
});

router.post("/assignments", async (req, res) => {
  try {
    const { dueDate, ...rest } = req.body;
    const assignment = await prisma.assignment.create({
      data: { ...rest, dueDate: new Date(dueDate) },
    });
    res.status(201).json({ success: true, data: assignment });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create assignment",
    });
  }
});

router.post("/research-projects", async (req, res) => {
  try {
    const { startDate, endDate, ...rest } = req.body;
    const project = await prisma.researchProject.create({
      data: {
        ...rest,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
      },
    });
    res.status(201).json({ success: true, data: project });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to create research project",
    });
  }
});

router.post("/attendances", async (req, res) => {
  try {
    const { date, ...rest } = req.body;
    const attendance = await prisma.attendance.create({
      data: { ...rest, date: new Date(date) },
    });
    res.status(201).json({ success: true, data: attendance });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to record attendance",
    });
  }
});

router.post("/notices", async (req, res) => {
  try {
    const { title, content, type, postedById, targetRole, priority } = req.body;
    const notice = await prisma.notice.create({
      data: {
        title,
        content,
        type,
        priority,
        targetRole: targetRole === "ALL" ? null : (targetRole as Role),
        postedById,
      },
    });
    res.status(201).json({ success: true, data: notice });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to post notice",
    });
  }
});

router.delete("/notices/:id", async (req, res) => {
  try {
    const noticeId = req.params.id;
    const notice = await prisma.notice.findFirst({ where: { id: noticeId } });
    if (!notice)
      return res.status(404).json({
        success: false,
        error: "Notice not found.",
      });

    await prisma.notice.delete({ where: { id: noticeId } });
    res.status(200).json({
      success: true,
      error: null,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to post notice",
    });
  }
});

router.post("/fee-payments", async (req, res) => {
  try {
    const { paidAt, status, ...rest } = req.body;
    const payment = await prisma.feePayment.create({
      data: {
        ...rest,
        status: status as PaymentStatus,
        paidAt: paidAt ? new Date(paidAt) : undefined,
      },
    });
    res.status(201).json({ success: true, data: payment });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to create fee payment",
    });
  }
});

router.post("/results", async (req, res) => {
  try {
    const result = await prisma.result.create({ data: req.body });
    res.status(201).json({ success: true, data: result });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to create result",
    });
  }
});

router.patch("/faculty/:id/review", async (req, res) => {
  try {
    const { avgRating, jobTitle, experienceYears, notes } = req.body;
    const existing = await prisma.faculty.findUnique({
      where: { id: req.params.id },
      select: { recentActivities: true },
    });
    const activities = Array.isArray(existing?.recentActivities)
      ? [...(existing.recentActivities as object[])]
      : [];
    activities.push({
      action: "Performance Review",
      timestamp: new Date().toISOString(),
      details: notes ?? "Review completed",
    });

    const faculty = await prisma.faculty.update({
      where: { id: req.params.id },
      data: {
        ...(avgRating !== undefined && { avgRating: Number(avgRating) }),
        ...(jobTitle !== undefined && { jobTitle }),
        ...(experienceYears !== undefined && {
          experienceYears: Number(experienceYears),
        }),
        recentActivities: activities,
      },
    });
    res.json({ success: true, data: faculty });
  } catch (error: unknown) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to save review",
    });
  }
});

export default router;

import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getStudentDashboard = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params as any;

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        user: { select: { email: true } },
        department: { select: { name: true, code: true } },
        results: {
          include: {
            course: { select: { code: true, name: true, credits: true } },
          },
          orderBy: { semester: "desc" },
        },
        feePayments: { orderBy: { semester: "desc" } },
        enrollments: {
          where: { status: "ACTIVE" },
          include: {
            course: {
              select: {
                code: true,
                name: true,
                credits: true,
                schedule: true,
                faculty: { select: { fullName: true } },
              },
            },
          },
        },
        attendances: { select: { status: true } },
      },
    });

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const notices = await prisma.notice.findMany({
      where: {
        OR: [{ targetRole: null }, { targetRole: "STUDENT" }],
      },
      orderBy: { postedAt: "desc" },
      take: 10,
      select: {
        id: true,
        title: true,
        content: true,
        type: true,
        postedAt: true,
      },
    });

    const graduateThisYear = await prisma.student.count({
      where: {
        academicYear: 'Final Year"',
      },
    });

    const present = student.attendances.filter(
      (a) => a.status === "PRESENT",
    ).length;
    const attendanceRate = student.attendances.length
      ? Math.round((present / student.attendances.length) * 100)
      : 0;

    const pendingFees = student.feePayments
      .filter((f) => f.status === "PENDING" || f.status === "OVERDUE")
      .reduce((sum, f) => sum + f.amount, 0);

    const gradeToGpa: Record<string, number> = {
      "A+": 4.0,
      A: 4.0,
      "A-": 3.7,
      "B+": 3.3,
      B: 3.0,
      "B-": 2.7,
      "C+": 2.3,
      C: 2.0,
      F: 0.0,
    };

    const results = student.results.map((r) => ({
      course: `${r.course.code}: ${r.course.name}`,
      courseCode: r.course.code,
      grade: r.grade,
      credits: r.creditsEarned ?? r.course.credits,
      gpa: gradeToGpa[r.grade] ?? 0,
      semester: r.semester,
      marks: r.marks,
    }));

    const fees = student.feePayments.map((f) => ({
      id: f.id,
      type: formatFeeType(f.type),
      amount: f.amount,
      status: f.status.toLowerCase(),
      semester: f.semester,
      dueDate: f.paidAt ? new Date(f.paidAt).toLocaleDateString() : "—",
      transactionId: f.transactionId,
    }));

    const achievements = Array.isArray(student.recentAchievements)
      ? (student.recentAchievements as {
          title?: string;
          description?: string;
          date?: string;
        }[])
      : [];

    const enrollments = student.enrollments.map((e) => ({
      enrollmentId: e.id,
      courseId: e.courseId,
      code: e.course.code,
      name: e.course.name,
      credits: e.course.credits,
      schedule: e.course.schedule ?? "TBA",
      instructor: e.course.faculty.fullName,
      semester: e.semester,
    }));

    res.json({
      success: true,
      data: {
        profile: {
          id: student.id,
          fullName: student.fullName,
          studentId: student.studentId,
          department: student.department?.name ?? "Unassigned",
          semester: student.currentSemester,
          academicYear: student.academicYear,
          cgpa: student.cgpa,
          completedCredits: student.completedCredits,
          phone: student.phone,
          address: student.address,
          profilePicture: student.profilePicture,
          email: student.user.email,
        },
        stats: {
          cgpa: student.cgpa,
          attendanceRate,
          pendingFees,
        },
        results,
        fees,
        notices: notices.map((n) => ({
          id: n.id,
          title: n.title,
          content: n.content,
          type: n.type,
          date: new Date(n.postedAt).toLocaleDateString(),
          urgent: n.type === "EXAM",
        })),
        achievements: achievements.map((a) => ({
          title: a.title ?? "Achievement",
          description: a.description ?? "",
          date: a.date,
        })),
        enrollments,
        graduateThisYear,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load student dashboard",
      error: error instanceof Error ? error.message : error,
    });
  }
};

export const getStudentDetail = async (req: Request, res: Response) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: req.params.id as string },
      include: {
        user: { select: { id: true, email: true, isActive: true } },
        department: { select: { name: true, code: true } },
        enrollments: {
          include: {
            course: {
              select: { id: true, code: true, name: true, semester: true },
            },
          },
        },
        feePayments: { orderBy: { semester: "desc" }, take: 10 },
        results: {
          include: { course: { select: { code: true, name: true } } },
          take: 10,
        },
      },
    });
    if (!student) {
      return res
        .status(404)
        .json({ success: false, error: "Student not found" });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to load student",
    });
  }
};

export const setStudentActive = async (req: Request, res: Response) => {
  try {
    const { isActive } = req.body;
    const student = await prisma.student.findUnique({
      where: { id: req.params.id as string },
      select: { userId: true },
    });
    if (!student) {
      return res
        .status(404)
        .json({ success: false, error: "Student not found" });
    }
    await prisma.user.update({
      where: { id: student.userId },
      data: { isActive: Boolean(isActive) },
    });
    res.json({ success: true, message: "Student status updated" });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to update status",
    });
  }
};

function formatFeeType(type: string): string {
  return type
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

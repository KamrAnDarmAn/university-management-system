import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getFacultyDashboard = async (req: Request, res: Response) => {
  try {
    const { facultyId } = req.params as any;

    const faculty = await prisma.faculty.findUnique({
      where: { id: facultyId },
      include: {
        department: { select: { name: true, code: true } },
        courses: {
          include: {
            enrollments: {
              where: { status: "ACTIVE" },
              select: { studentId: true },
            },
            assignments: { select: { id: true } },
            results: { select: { grade: true, studentId: true } },
            attendances: { select: { status: true } },
          },
        },
        assignments: { select: { id: true } },
        researchProjects: true,
        publications: true,
      },
    });

    if (!faculty) {
      return res
        .status(404)
        .json({ success: false, message: "Faculty not found" });
    }

    const studentIds = new Set<string>();
    faculty.courses.forEach((c) =>
      c.enrollments.forEach((e) => studentIds.add(e.studentId)),
    );

    const courses = faculty.courses.map((course) => {
      const grades = course.results.map((r) => r.grade);
      const present = course.attendances.filter(
        (a) => a.status === "PRESENT",
      ).length;
      const totalAtt = course.attendances.length;
      const passCount = grades.filter((g) => !["F", "W"].includes(g)).length;

      return {
        id: course.id,
        code: course.code,
        name: course.name,
        schedule: course.schedule ?? "TBA",
        semester: course.semester,
        credits: course.credits,
        studentCount: course.enrollments.length,
        assignmentCount: course.assignments.length,
        avgGrade: grades.length ? modeGrade(grades) : "—",
        passRate: grades.length
          ? `${Math.round((passCount / grades.length) * 100)}%`
          : "—",
        attendance: totalAtt
          ? `${Math.round((present / totalAtt) * 100)}%`
          : "—",
      };
    });

    const coursePerformance = courses.map((c) => ({
      course: c.code,
      avgGrade: c.avgGrade,
      passRate: c.passRate,
      attendance: c.attendance,
    }));

    const recentActivities = Array.isArray(faculty.recentActivities)
      ? (
          faculty.recentActivities as {
            action?: string;
            details?: string;
            timestamp?: string;
          }[]
        ).map((a) => ({
          type: "Activity",
          description: a.details ?? a.action ?? "Activity",
          time: formatRelativeTime(a.timestamp),
        }))
      : [];

    const upcomingTasks = Array.isArray(faculty.upcomingTasks)
      ? (
          faculty.upcomingTasks as {
            title?: string;
            dueDate?: string;
            priority?: string;
          }[]
        ).map((t) => ({
          task: t.title ?? "Task",
          deadline: t.dueDate
            ? new Date(t.dueDate).toLocaleDateString()
            : "No date",
          priority: (t.priority ?? "MEDIUM").toLowerCase(),
        }))
      : [];

    const collaborations = faculty.researchProjects.reduce(
      (sum, p) => sum + (p.collaborations ?? 0),
      0,
    );

    const notices = await prisma.notice.findMany({
      where: {
        postedById: facultyId,
      },
    });
    res.json({
      success: true,
      data: {
        profile: {
          id: faculty.id,
          fullName: faculty.fullName,
          employeeId: faculty.employeeId,
          jobTitle: faculty.jobTitle,
          experienceYears: faculty.experienceYears,
          avgRating: faculty.avgRating,
          profilePicture: faculty.profilePicture,
          department: faculty.department?.name ?? "Unassigned",
        },
        stats: {
          courses: faculty.courses.length,
          students: studentIds.size,
          assignments: faculty.assignments.length,
          avgRating: faculty.avgRating,
          notices,
        },
        courses,
        coursePerformance,
        recentActivities,
        upcomingTasks,
        research: {
          publications: faculty.publications.length,
          ongoingProjects: faculty.researchProjects.filter(
            (p) => p.status === "ONGOING",
          ).length,
          collaborations,
          projects: faculty.researchProjects.map((p) => ({
            id: p.id,
            title: p.title,
            status: p.status,
            startDate: p.startDate,
            collaborations: p.collaborations,
          })),
          publicationList: faculty.publications.map((p) => ({
            id: p.id,
            title: p.title,
            year: p.year,
            journal: p.journal,
          })),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load faculty dashboard",
      error: error instanceof Error ? error.message : error,
    });
  }
};

function modeGrade(grades: string[]): string {
  const counts: Record<string, number> = {};
  for (const g of grades) counts[g] = (counts[g] ?? 0) + 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
}

export const getFacultyDetail = async (req: Request, res: Response) => {
  try {
    const faculty = await prisma.faculty.findUnique({
      where: { id: req.params.id as string },
      include: {
        user: { select: { id: true, email: true, isActive: true } },
        department: { select: { name: true, code: true } },
        courses: {
          select: {
            id: true,
            code: true,
            name: true,
            semester: true,
            credits: true,
            _count: { select: { enrollments: true, assignments: true } },
          },
        },
        researchProjects: { take: 5, orderBy: { startDate: "desc" } },
        publications: { take: 5, orderBy: { year: "desc" } },
      },
    });
    if (!faculty) {
      return res
        .status(404)
        .json({ success: false, error: "Faculty not found" });
    }
    res.json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to load faculty",
    });
  }
};

function formatRelativeTime(value?: string): string {
  if (!value) return "Recently";
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

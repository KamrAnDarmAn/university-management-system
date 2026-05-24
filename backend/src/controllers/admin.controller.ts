import { prisma } from "../lib/prisma";
import { Request, Response } from "express";

interface UniversityStats {
  totalStudents: number;
  totalFaculty: number;
  totalDepartments: number;
  totalRevenue: number;
  pendingFees: number;
  collectedFees: number;
}

// const recentActivities = [
//   {
//     type: "student",
//     description: "New student registration: 145 applications",
//     time: "2 hours ago",
//     status: "success",
//   },
//   {
//     type: "payment",
//     description: "Fee collection: ৳2,850,000 received",
//     time: "4 hours ago",
//     status: "success",
//   },
//   {
//     type: "faculty",
//     description: "Faculty performance review completed",
//     time: "6 hours ago",
//     status: "info",
//   },
//   {
//     type: "system",
//     description: "System backup completed successfully",
//     time: "8 hours ago",
//     status: "success",
//   },
//   {
//     type: "alert",
//     description: "Server maintenance scheduled",
//     time: "1 day ago",
//     status: "warning",
//   },
// ];

// const paymentAnalytics = {
//   totalCollected: 43150000,
//   totalPending: 2350000,
//   thisMonth: 8500000,
//   lastMonth: 7200000,
//   collectionRate: 94.8,
// };

// const systemHealth = {
//   serverUptime: 99.8,
//   databaseHealth: 98.5,
//   backupStatus: "Current",
//   lastBackup: "2 hours ago",
// };

export const universtyStats = async (req: Request, res: Response) => {
  try {
    const [
      totalStudents,
      totalFaculty,
      totalDepartments,
      totalRevenue,
      pendingFees,
      collectedFees,
      collectedRate,
    ] = await prisma.$transaction(async (tx) => {
      const totalStudents = await tx.student.count();
      const totalFaculty = await tx.faculty.count();
      const totalDepartments = await tx.department.count();

      const paidFees = await tx.feePayment.findMany({
        where: { status: "PAID" },
        select: { amount: true },
      });

      const pendingFeeRecords = await tx.feePayment.findMany({
        where: { status: { in: ["PENDING", "OVERDUE"] } },
        select: { amount: true },
      });

      const totalCollectedFees = paidFees.reduce((a, b) => a + b.amount, 0);
      const totalPendingFess = pendingFeeRecords.reduce((a, b) => a + b.amount, 0);

      const totalRevenue = totalCollectedFees + totalPendingFess;

      const collectedRate =
        totalRevenue > 0 ? (100 * totalCollectedFees) / totalRevenue : 0;

      return [
        totalStudents,
        totalFaculty,
        totalDepartments,
        totalRevenue,
        totalPendingFess,
        totalCollectedFees,
        collectedRate,
      ];
    });
    res.status(200).json({
      success: true,
      message: "Success",
      data: {
        totalStudents,
        totalFaculty,
        totalDepartments,
        totalRevenue,
        pendingFees,
        collectedFees,
        collectedRate,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Internal Server Error.", error });
  }
};

interface DepartmentStats {
  name: string;
  students: number;
  faculty: number;
  revenue: number;
  studentJoindThisYear?: number;
  graduatesThisYear?: number;
}

interface DepartmentResponse {
  success: boolean;
  error?: any | null;
  message: string;
  data: {
    studentJoindThisYear?: number;
    graduatesThisYear?: number;
    departments?: DepartmentStats[] | any | null;
  } | null;
}
export const departmentStats = async (
  req: Request,
  res: Response<DepartmentResponse>,
) => {
  //   {
  //     name: "Computer Science & Engineering",
  //     students: 2180,
  //     faculty: 45,
  //     revenue: 8500000,
  //   }[],
  try {
    const departments = await prisma.department.findMany({
      include: {
        students: {
          select: {
            feePayments: {
              select: {
                amount: true,
              },
            },
          },
        },

        _count: {
          select: {
            faculty: true,
            students: true,
          },
        },
      },
    });

    const graduatesThisYear = await prisma.student.count({
      where: {
        academicYear: "4th Year",
      },
    });

    const studentJoindThisYear = await prisma.student.count({
      where: {
        academicYear: "1st Year",
      },
    });

    const normalizedDepartments = departments.map((dept) => {
      const revenue = dept.students.reduce((a, b) => {
        let r = b.feePayments.reduce((a, b) => a + b.amount, 0);
        return a + r;
      }, 0);
      return {
        name: dept.name,
        faculty: dept._count.faculty,
        students: dept._count.students,
        revenue,
      };
    });

    res.json({
      success: true,
      message: "success",
      data: {
        departments: normalizedDepartments,
        graduatesThisYear,
        studentJoindThisYear,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unexpected server error",
      data: null,
      error: error,
    });
  }
};

export const getFacultyBreakdown = async (_req: Request, res: Response) => {
  try {
    const faculty = await prisma.faculty.findMany({
      select: { jobTitle: true },
    });

    const counts = {
      total: faculty.length,
      professors: 0,
      associate: 0,
      assistant: 0,
      other: 0,
    };

    for (const f of faculty) {
      const title = f.jobTitle.toLowerCase();
      if (title.includes("professor") && !title.includes("associate") && !title.includes("assistant")) {
        counts.professors++;
      } else if (title.includes("associate")) {
        counts.associate++;
      } else if (title.includes("assistant")) {
        counts.assistant++;
      } else {
        counts.other++;
      }
    }

    res.json({ success: true, data: counts });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to load faculty breakdown", error });
  }
};

export const getFinanceBreakdown = async (_req: Request, res: Response) => {
  try {
    const payments = await prisma.feePayment.findMany({
      where: { status: "PAID" },
      select: { amount: true, type: true },
    });

    const byType: Record<string, number> = {};
    let total = 0;
    for (const p of payments) {
      byType[p.type] = (byType[p.type] ?? 0) + p.amount;
      total += p.amount;
    }

    const breakdown = Object.entries(byType).map(([type, amount]) => ({
      type: formatFeeLabel(type),
      amount,
      percent: total > 0 ? Math.round((amount / total) * 100) : 0,
    }));

    res.json({
      success: true,
      data: { total, breakdown },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to load finance data", error });
  }
};

export const getRecentActivities = async (_req: Request, res: Response) => {
  try {
    const logs = await prisma.systemLog.findMany({
      orderBy: { timestamp: "desc" },
      take: 10,
    });

    const activities = logs.map((log) => ({
      type: log.status.toLowerCase(),
      description: log.action,
      time: formatTimeAgo(log.timestamp),
      status:
        log.status === "SUCCESS"
          ? "success"
          : log.status === "WARNING"
            ? "warning"
            : log.status === "ERROR"
              ? "error"
              : "info",
    }));

    res.json({ success: true, data: activities });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to load activities", error });
  }
};

export const listStudents = async (_req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      orderBy: { fullName: "asc" },
      include: {
        department: { select: { name: true } },
        user: { select: { email: true, isActive: true } },
      },
    });
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to list students", error });
  }
};

export const listFaculty = async (_req: Request, res: Response) => {
  try {
    const faculty = await prisma.faculty.findMany({
      orderBy: { fullName: "asc" },
      include: {
        department: { select: { name: true } },
        user: { select: { email: true, isActive: true } },
        _count: { select: { courses: true } },
      },
    });
    res.json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to list faculty", error });
  }
};

function formatFeeLabel(type: string): string {
  return type
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

function formatTimeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

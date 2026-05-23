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
      const totalStudents = await tx.user.count();
      const totalFaculty = await tx.faculty.count();
      const totalDepartments = await tx.department.count();

      const paidFees = await tx.feePayment.findMany({
        where: {
          status: "PAID",
        },
        select: {
          amount: true,
        },
      });

      const pendingFees = await tx.feePayment.findMany({
        where: {
          status: "PAID",
        },
        select: {
          amount: true,
        },
      });

      const totalCollectedFees = paidFees.reduce((a, b) => a + b.amount, 0);
      const totalPendingFess = pendingFees.reduce((a, b) => a + b.amount, 0);

      const totalRevenue = totalCollectedFees + totalPendingFess;

      const collectedRate = (100 * totalCollectedFees) / totalRevenue;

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
      success: true,
      message: "Unexpected server error",
      data: null,
      error: error,
    });
  }
};

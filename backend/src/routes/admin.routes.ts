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

router.post("/create-data", async (req, res) => {
  try {
    // 2. Mock Departments
    const deptData = [
      {
        name: "Computer Science & Engineering",
        code: "CSE",
        description: "Tech & Software",
      },
      {
        name: "Electrical Engineering",
        code: "EEE",
        description: "Power & Electronics",
      },
      {
        name: "Business Administration",
        code: "BBA",
        description: "Management & Finance",
      },
    ];

    const departments = [];
    for (const d of deptData) {
      const created = await prisma.department.create({ data: d });
      departments.push(created);
    }

    // 3. Create Admin User
    const adminUser = await prisma.user.create({
      data: {
        email: "admin@university.edu",
        password: "$hashed_password_here", // Use bcrypt in production
        role: "ADMIN",
        admin: {
          create: {
            fullName: "Sarah Jenkins",
            adminId: "AD2026001",
            roleTitle: "System Administrator",
            department: "Administration",
            accessLevel: "Full Administrative Access",
            recentActivities: [
              {
                action: "Database Seed",
                timestamp: new Date(),
                status: "SUCCESS",
                details: "Initial seed run",
              },
            ],
          },
        },
      },
    });

    // 4. Create Faculty Users
    const facultyNames = [
      "Dr. Alan Turing",
      "Dr. Grace Hopper",
      "Ada Lovelace",
    ];
    const faculties = [];

    for (let i = 0; i < facultyNames.length; i++) {
      const facultyUser = await prisma.user.create({
        data: {
          email: `faculty${i + 1}@university.edu`,
          password: "$hashed_password_here",
          role: "FACULTY",
          faculty: {
            create: {
              fullName: facultyNames[i],
              employeeId: `FAC202600${i + 1}`,
              jobTitle: "Associate Professor",
              experienceYears: 5 + i,
              avgRating: 4.5 + i * 0.1,
              departmentId: departments[i % departments.length].id,
              recentActivities: [
                {
                  action: "Log In",
                  timestamp: new Date(),
                  details: "Web access",
                },
              ],
              upcomingTasks: [
                {
                  title: "Grade Midterms",
                  dueDate: new Date(),
                  priority: "HIGH",
                },
              ],
            },
          },
        },
        include: { faculty: true },
      });
      faculties.push(facultyUser.faculty);
    }

    // 5. Create Courses linked to Faculty and Departments
    const courseTemplates = [
      { code: "CSE401", name: "Software Engineering", credits: 3 },
      { code: "CSE101", name: "Introduction to Programming", credits: 4 },
      { code: "EEE201", name: "Circuit Analysis", credits: 3 },
    ];

    const courses = [];
    for (let i = 0; i < courseTemplates.length; i++) {
      const createdCourse = await prisma.course.create({
        data: {
          code: courseTemplates[i].code,
          name: courseTemplates[i].name,
          credits: courseTemplates[i].credits,
          semester: "Spring 2026",
          schedule: "TTH 15:00-16:30",
          facultyId: faculties[i % faculties.length]!.id,
          departmentId: departments[i % departments.length].id,
        },
      });
      courses.push(createdCourse);
    }

    // 6. Create Student Users
    const studentNames = [
      "Alice Smith",
      "Bob Jones",
      "Charlie Brown",
      "Diana Prince",
    ];
    const students = [];

    for (let i = 0; i < studentNames.length; i++) {
      const studentUser = await prisma.user.create({
        data: {
          email: `student${i + 1}@university.edu`,
          password: "$hashed_password_here",
          role: "STUDENT",
          student: {
            create: {
              fullName: studentNames[i],
              studentId: `ST202600${i + 1}`,
              currentSemester: "Spring 2026",
              academicYear: "3rd Year",
              cgpa: 3.2 + i * 0.2,
              completedCredits: 60 + i * 3,
              dateOfBirth: new Date("2004-05-15"),
              phone: `+1555010${i}`,
              departmentId: departments[i % departments.length].id,
              recentAchievements: [
                {
                  title: "Dean List",
                  date: "2025-12-20",
                  description: "Top GPA",
                },
              ],
            },
          },
        },
        include: { student: true },
      });
      students.push(studentUser.student);
    }

    // 7. Academic Progress (Enrollments, Results, Attendance)
    for (let i = 0; i < students.length; i++) {
      const assignedCourse = courses[i % courses.length];

      // Enrollment
      await prisma.enrollment.create({
        data: {
          studentId: students[i]!.id,
          courseId: assignedCourse.id,
          semester: "Spring 2026",
          status: "ACTIVE",
        },
      });

      // Result
      await prisma.result.create({
        data: {
          studentId: students[i]!.id,
          courseId: assignedCourse.id,
          semester: "Spring 2026",
          grade: i % 2 === 0 ? "A+" : "B",
          marks: i % 2 === 0 ? 95.5 : 82.0,
          creditsEarned: assignedCourse.credits,
        },
      });

      // Attendance
      await prisma.attendance.create({
        data: {
          studentId: students[i]!.id,
          courseId: assignedCourse.id,
          date: new Date(),
          status: "PRESENT",
          remarks: "On time",
        },
      });

      // Fee Payments
      await prisma.feePayment.create({
        data: {
          studentId: students[i]!.id,
          semester: "Spring 2026",
          amount: 1500.0,
          type: "SEMESTER_FEE",
          status: "PAID",
          paidAt: new Date(),
          transactionId: `TXN${Date.now()}${i}`,
        },
      });
    }

    // 8. Shared & Ancillary Models (Assignments, Research, Notices, Logs)
    await prisma.assignment.create({
      data: {
        title: "Project Proposal",
        courseId: courses[0].id,
        facultyId: faculties[0]!.id,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        maxMarks: 100,
        description: "Submit your team project outline.",
      },
    });

    await prisma.researchProject.create({
      data: {
        title: "AI Ethics in Higher Education",
        status: "ONGOING",
        startDate: new Date(),
        facultyId: faculties[0]!.id,
      },
    });

    await prisma.publication.create({
      data: {
        title: "Neural Networks 101",
        year: 2025,
        journal: "IEEE Software",
        facultyId: faculties[1]!.id,
      },
    });

    await prisma.notice.create({
      data: {
        title: "Midterm Policy 2026",
        content: "Please check your schedules.",
        type: "ACADEMIC",
        postedById: faculties[0]!.id,
        targetRole: "STUDENT",
      },
    });

    await prisma.systemLog.create({
      data: {
        action: "SEED_COMPLETE",
        status: "SUCCESS",
        details: { message: "Mock data population finished successfully." },
      },
    });

    res
      .status(201)
      .json({ success: true, message: "Database populated with mock data." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error });
  }
});

export default router;

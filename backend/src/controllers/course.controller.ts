import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getCourseById = async (req: Request, res: Response) => {
  try {
    const course = (await prisma.course.findUnique({
      where: { id: req.params.id as string },
      include: {
        faculty: { select: { id: true, fullName: true, employeeId: true } },
        department: { select: { id: true, name: true, code: true } },
        enrollments: {
          where: { status: "ACTIVE" },
          include: {
            student: {
              select: {
                id: true,
                fullName: true,
                studentId: true,
                currentSemester: true,
                user: { select: { email: true } },
              },
            },
          },
          orderBy: { enrolledAt: "desc" },
        },
        assignments: {
          orderBy: { dueDate: "asc" },
          include: {
            faculty: { select: { fullName: true } },
          },
        },
        _count: {
          select: {
            enrollments: true,
            assignments: true,
            attendances: true,
            results: true,
          },
        },
      },
    })) as any;

    if (!course) {
      return res
        .status(404)
        .json({ success: false, error: "Course not found" });
    }

    res.json({
      success: true,
      data: {
        id: course.id,
        code: course.code,
        name: course.name,
        credits: course.credits,
        semester: course.semester,
        schedule: course.schedule,
        description: course.description,
        facultyId: course.facultyId,
        departmentId: course.departmentId,
        faculty: course.faculty,
        department: course.department,
        counts: course._count,
        enrollments: course.enrollments.map((e: any) => ({
          id: e.id,
          studentId: e.studentId,
          semester: e.semester,
          status: e.status,
          enrolledAt: e.enrolledAt,
          student: e.student,
        })),
        assignments: course.assignments.map((a: any) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          dueDate: a.dueDate,
          maxMarks: a.maxMarks,
          facultyId: a.facultyId,
          facultyName: a.faculty.fullName,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to load course",
    });
  }
};

export const updateCourse = async (req: Request, res: Response) => {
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
    const course = await prisma.course.update({
      where: { id: req.params.id as string },
      data: {
        ...(code !== undefined && { code }),
        ...(name !== undefined && { name }),
        ...(credits !== undefined && { credits: Number(credits) }),
        ...(semester !== undefined && { semester }),
        ...(schedule !== undefined && { schedule }),
        ...(description !== undefined && { description }),
        ...(facultyId !== undefined && { facultyId }),
        ...(departmentId !== undefined && { departmentId }),
      },
    });
    res.json({ success: true, data: course });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to update course",
    });
  }
};

export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const courseId = req.params.id as string;
    await prisma.$transaction(async (tx) => {
      await tx.attendance.deleteMany({ where: { courseId } });
      await tx.result.deleteMany({ where: { courseId } });
      await tx.enrollment.deleteMany({ where: { courseId } });
      await tx.assignment.deleteMany({ where: { courseId } });
      await tx.course.delete({ where: { id: courseId as string } });
    });
    res.json({ success: true, message: "Course deleted" });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete course",
    });
  }
};

export const deleteEnrollment = async (req: Request, res: Response) => {
  try {
    await prisma.enrollment.delete({ where: { id: req.params.id as string } });
    res.json({ success: true, message: "Student removed from course" });
  } catch (error) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to remove enrollment",
    });
  }
};

export const deleteAssignment = async (req: Request, res: Response) => {
  try {
    await prisma.assignment.delete({ where: { id: req.params.id as string } });
    res.json({ success: true, message: "Assignment deleted" });
  } catch (error) {
    res.status(400).json({
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete assignment",
    });
  }
};

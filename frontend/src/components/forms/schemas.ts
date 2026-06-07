import { z } from "zod";

const optionalString = z.string().optional().or(z.literal(""));
const semesterPattern = z.string().min(1, "Semester is required");

export const achievementSchema = z.object({
  title: z.string().min(1, "Title is required"),
  date: z.string().min(1, "Date is required"),
  description: z.string().optional(),
});

export const addStudentSchema = z
  .object({
    email: z.email("Valid email is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8),
    fullName: z.string().min(2, "Full name is required"),
    departmentId: z.string().min(1, "Department is required"),
    currentSemester: semesterPattern,
    academicYear: z.string().min(1, "Academic year is required"),
    cgpa: z.number().min(0).max(4),
    completedCredits: z.number().int().min(0),
    dateOfBirth: z.string().optional(),
    phone: optionalString,
    address: optionalString,
    profilePicture: optionalString,
    achievementTitle: optionalString,
    achievementDate: optionalString,
    achievementDescription: optionalString,
    enrollInCourse: z.boolean(),
    courseId: z.string().optional(),
    enrollmentSemester: z.string().optional(),
    createInitialFee: z.boolean(),
    feeAmount: z.number().optional(),
    feeType: z.string().optional(),
    feeSemester: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => !data.enrollInCourse || !!data.courseId, {
    message: "Select a course to enroll",
    path: ["courseId"],
  })
  .refine(
    (data) =>
      !data.createInitialFee ||
      (data.feeAmount !== undefined && data.feeAmount > 0 && !!data.feeType),
    { message: "Fee amount and type are required", path: ["feeAmount"] },
  );

export type AddStudentFormValues = z.infer<typeof addStudentSchema>;

export const addFacultySchema = z
  .object({
    email: z.email("Valid email is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8),
    fullName: z.string().min(2, "Full name is required"),
    jobTitle: z.string().min(1, "Job title is required"),
    departmentId: z.string().min(1, "Department is required"),
    experienceYears: z.number().int().min(0),
    profilePicture: optionalString,
    avgRating: z.number().min(0).max(5),
    taskTitle: optionalString,
    taskDueDate: optionalString,
    taskPriority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type AddFacultyFormValues = z.infer<typeof addFacultySchema>;

export const addCourseSchema = z.object({
  code: z.string().min(2, "Course code is required"),
  name: z.string().min(2, "Course name is required"),
  credits: z.number().int().min(1).max(6),
  semester: semesterPattern,
  schedule: z.string().min(1, "Schedule is required"),
  description: optionalString,
  facultyId: z.string().min(1, "Faculty is required"),
  departmentId: z.string().min(1, "Department is required"),
});

export type AddCourseFormValues = z.infer<typeof addCourseSchema>;

export const createAssignmentSchema = z.object({
  title: z.string().min(2, "Title is required"),
  courseId: z.string().min(1, "Course is required"),
  facultyId: z.string().min(1, "Faculty is required"),
  dueDate: z.string().min(1, "Due date is required"),
  description: optionalString,
  maxMarks: z.number().positive().optional(),
});

export type CreateAssignmentFormValues = z.infer<typeof createAssignmentSchema>;

export const researchProjectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: optionalString,
  status: z.enum(["ONGOING", "COMPLETED", "PROPOSAL"]),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  collaborations: z.number().int().min(0),
  facultyId: z.string().min(1, "Faculty is required"),
});

export type ResearchProjectFormValues = z.infer<typeof researchProjectSchema>;

export const markAttendanceSchema = z.object({
  studentId: z.string().min(1, "Student is required"),
  courseId: z.string().min(1, "Course is required"),
  date: z.string().min(1, "Date is required"),
  status: z.enum(["PRESENT", "ABSENT", "LATE"]),
  remarks: optionalString,
});

export type MarkAttendanceFormValues = z.infer<typeof markAttendanceSchema>;

export const postNoticeSchema = z.object({
  title: z.string().min(2, "Title is required"),
  content: z.string().min(5, "Content is required"),
  type: z.enum(["GENERAL", "EXAM", "EVENT", "ACADEMIC"]),
  postedById: z.string().min(1, "Posted by is required"),
  targetRole: z.enum(["ALL", "STUDENT", "FACULTY", "ADMIN"]),
  priority: z.enum(["HIGH", "MEDIUM", "LOW"]),
});

export type PostNoticeFormValues = z.infer<typeof postNoticeSchema>;

export const updateProfileSchema = z.object({
  studentId: z.string().min(1),
  fullName: z.string().min(2, "Full name is required"),
  departmentId: z.string().optional(),
  phone: optionalString,
  address: optionalString,
  dateOfBirth: z.string().optional(),
  profilePicture: optionalString,
  priority: z.enum(["HIGH", "MEDIUM", "LOW"]).default("MEDIUM"),
});

export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>;

export const payFeeSchema = z.object({
  studentId: z.string().min(1, "Student is required"),
  semester: semesterPattern,
  amount: z.number().positive("Amount must be positive"),
  type: z.enum(["SEMESTER_FEE", "EXAM_FEE", "LIBRARY_FEE", "LAB_FEE"]),
  status: z.enum(["PENDING", "PAID", "OVERDUE", "REFUNDED"]),
  transactionId: optionalString,
  paidAt: z.string().optional(),
});

export type PayFeeFormValues = z.infer<typeof payFeeSchema>;

export const requestCertificateSchema = z.object({
  studentId: z.string().min(1),
  certificateType: z.enum([
    "TRANSCRIPT",
    "ENROLLMENT",
    "COMPLETION",
    "RECOMMENDATION",
  ]),
  purpose: z.string().min(5, "Please describe the purpose"),
  deliveryEmail: z.email("Valid email is required"),
});

export type RequestCertificateFormValues = z.infer<
  typeof requestCertificateSchema
>;

export const performanceReviewSchema = z.object({
  facultyId: z.string().min(1, "Faculty member is required"),
  avgRating: z.number().min(0).max(5),
  jobTitle: z.string().min(1, "Job title is required"),
  experienceYears: z.number().int().min(0),
  notes: z.string().min(5, "Review notes are required"),
});

export type PerformanceReviewFormValues = z.infer<
  typeof performanceReviewSchema
>;

export type DepartmentOption = { id: string; name: string; code: string };
export type CourseOption = {
  id: string;
  code: string;
  name: string;
  credits: number;
  semester: string;
  facultyId: string;
  departmentId: string | null;
};
export type StudentOption = {
  id: string;
  fullName: string;
  studentId: string;
  departmentId: string | null;
  currentSemester: string;
};
export type FacultyOption = {
  id: string;
  fullName: string;
  employeeId: string;
  departmentId: string | null;
  jobTitle: string;
};

export interface CourseEnrollmentRow {
  id: string;
  studentId: string;
  semester: string;
  status: string;
  enrolledAt: string;
  student: {
    id: string;
    fullName: string;
    studentId: string;
    currentSemester: string;
    user: { email: string };
  };
}

export interface CourseAssignmentRow {
  id: string;
  title: string;
  description: string | null;
  dueDate: string;
  maxMarks: number | null;
  facultyId: string;
  facultyName: string;
}

export interface CourseDetail {
  id: string;
  code: string;
  name: string;
  credits: number;
  semester: string;
  schedule: string | null;
  description: string | null;
  facultyId: string;
  departmentId: string | null;
  faculty: { id: string; fullName: string; employeeId: string };
  department: { id: string; name: string; code: string } | null;
  counts: {
    enrollments: number;
    assignments: number;
    attendances: number;
    results: number;
  };
  enrollments: CourseEnrollmentRow[];
  assignments: CourseAssignmentRow[];
}

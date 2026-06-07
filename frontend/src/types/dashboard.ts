export interface UniversityStats {
  totalStudents: number;
  totalFaculty: number;
  totalDepartments: number;
  totalRevenue: number;
  pendingFees: number;
  collectedFees: number;
  collectedRate: number;
}

export interface DepartmentRow {
  name: string;
  students: number;
  faculty: number;
  revenue: number;
}

export interface DepartmentStatsData {
  departments: DepartmentRow[];
  graduatesThisYear: number;
  studentsJoinedThisYear: number;
}

export interface FacultyBreakdown {
  total: number;
  professors: number;
  associate: number;
  assistant: number;
  other: number;
}

export interface FinanceBreakdownItem {
  type: string;
  amount: number;
  percent: number;
}

export interface ActivityItem {
  type: string;
  description: string;
  time: string;
  status: string;
}

export interface AdminStudentRow {
  id: string;
  fullName: string;
  studentId: string;
  currentSemester: string;
  academicYear: string;
  cgpa: number;
  department?: { name: string } | null;
  user: { email: string; isActive: boolean };
}

export interface AdminFacultyRow {
  id: string;
  fullName: string;
  employeeId: string;
  jobTitle: string;
  experienceYears: number;
  avgRating: number;
  department?: { name: string } | null;
  user: { email: string; isActive: boolean };
  _count: { courses: number };
}

export interface FacultyDashboardData {
  profile: {
    id: string;
    fullName: string;
    employeeId: string;
    jobTitle: string;
    experienceYears: number;
    avgRating: number;
    profilePicture: string | null;
    department: string;
  };
  stats: {
    courses: number;
    students: number;
    assignments: number;
    avgRating: number;
    notices: any;
  };
  courses: {
    id: string;
    code: string;
    name: string;
    schedule: string;
    semester: string;
    credits: number;
    studentCount: number;
    assignmentCount: number;
    avgGrade: string;
    passRate: string;
    attendance: string;
  }[];
  coursePerformance: {
    course: string;
    avgGrade: string;
    passRate: string;
    attendance: string;
  }[];
  recentActivities: { type: string; description: string; time: string }[];
  upcomingTasks: { task: string; deadline: string; priority: string }[];
  research: {
    publications: number;
    ongoingProjects: number;
    collaborations: number;
    projects: {
      id: string;
      title: string;
      status: string;
      startDate: string;
      collaborations: number;
    }[];
    publicationList: {
      id: string;
      title: string;
      year: number;
      journal: string | null;
    }[];
  };
}

export interface StudentDashboardData {
  profile: {
    id: string;
    fullName: string;
    studentId: string;
    department: string;
    semester: string;
    academicYear: string;
    cgpa: number;
    completedCredits: number;
    phone: string | null;
    address: string | null;
    profilePicture: string | null;
    email: string;
  };
  stats: {
    cgpa: number;
    attendanceRate: number;
    pendingFees: number;
  };
  results: {
    course: string;
    courseCode: string;
    grade: string;
    credits: number;
    gpa: number;
    semester: string;
    marks: number | null;
  }[];
  fees: {
    id: string;
    type: string;
    amount: number;
    status: string;
    semester: string;
    dueDate: string;
    transactionId: string | null;
  }[];
  notices: {
    id: string;
    title: string;
    content: string;
    type: string;
    date: string;
    urgent: boolean;
  }[];
  achievements: { title: string; description: string; date?: string }[];
  enrollments: {
    enrollmentId: string;
    courseId: string;
    code: string;
    name: string;
    credits: number;
    schedule: string;
    instructor: string;
    semester: string;
  }[];
}

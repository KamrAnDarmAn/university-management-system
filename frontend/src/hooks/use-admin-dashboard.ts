import { useCallback, useEffect, useState } from "react";
import { adminRequest } from "../lib/api";
import type {
  ActivityItem,
  AdminFacultyRow,
  AdminStudentRow,
  DepartmentStatsData,
  FacultyBreakdown,
  FinanceBreakdownItem,
  UniversityStats,
} from "../types/dashboard";

export function useAdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [universityStats, setUniversityStats] = useState<UniversityStats | null>(null);
  const [departmentStats, setDepartmentStats] = useState<DepartmentStatsData | null>(null);
  const [facultyBreakdown, setFacultyBreakdown] = useState<FacultyBreakdown | null>(null);
  const [financeBreakdown, setFinanceBreakdown] = useState<{
    total: number;
    breakdown: FinanceBreakdownItem[];
  } | null>(null);
  const [recentActivities, setRecentActivities] = useState<ActivityItem[]>([]);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [faculty, setFaculty] = useState<AdminFacultyRow[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        statsRes,
        deptRes,
        facultyRes,
        financeRes,
        activitiesRes,
        studentsRes,
        facultyListRes,
      ] = await Promise.all([
        adminRequest<UniversityStats>("/university-stats"),
        adminRequest<{
          departments: DepartmentStatsData["departments"];
          graduatesThisYear: number;
          studentJoindThisYear?: number;
          studentsJoinedThisYear?: number;
        }>("/department-stats"),
        adminRequest<FacultyBreakdown>("/faculty-breakdown"),
        adminRequest<{ total: number; breakdown: FinanceBreakdownItem[] }>(
          "/finance-breakdown",
        ),
        adminRequest<ActivityItem[]>("/recent-activities"),
        adminRequest<AdminStudentRow[]>("/students"),
        adminRequest<AdminFacultyRow[]>("/faculty"),
      ]);

      if (statsRes.success && statsRes.data) setUniversityStats(statsRes.data);
      if (deptRes.success && deptRes.data) {
        setDepartmentStats({
          departments: deptRes.data.departments ?? [],
          graduatesThisYear: deptRes.data.graduatesThisYear ?? 0,
          studentsJoinedThisYear:
            deptRes.data.studentsJoinedThisYear ??
            deptRes.data.studentJoindThisYear ??
            0,
        });
      }
      if (facultyRes.success && facultyRes.data) setFacultyBreakdown(facultyRes.data);
      if (financeRes.success && financeRes.data) setFinanceBreakdown(financeRes.data);
      if (activitiesRes.success && activitiesRes.data)
        setRecentActivities(activitiesRes.data);
      if (studentsRes.success && studentsRes.data) setStudents(studentsRes.data);
      if (facultyListRes.success && facultyListRes.data) setFaculty(facultyListRes.data);

      const failed = [
        statsRes,
        deptRes,
        facultyRes,
        financeRes,
        activitiesRes,
        studentsRes,
        facultyListRes,
      ].find((r) => !r.success);
      if (failed && !statsRes.success) {
        setError(failed.error ?? "Failed to load admin dashboard");
      }
    } catch {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    loading,
    error,
    universityStats,
    departmentStats,
    facultyBreakdown,
    financeBreakdown,
    recentActivities,
    students,
    faculty,
    refresh: load,
  };
}

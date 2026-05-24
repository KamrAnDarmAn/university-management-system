import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import type { StudentDashboardData } from "../types/dashboard";

export function useStudentDashboard(studentId: string | undefined) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<StudentDashboardData | null>(null);

  const load = useCallback(async () => {
    if (!studentId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    const res = await apiRequest<StudentDashboardData>(
      `/student/dashboard/${studentId}`,
    );
    if (res.success && res.data) {
      setData(res.data);
    } else {
      setError(res.error ?? "Failed to load student dashboard");
    }
    setLoading(false);
  }, [studentId]);

  useEffect(() => {
    load();
  }, [load]);

  return { loading, error, data, refresh: load };
}

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import type { FacultyDashboardData } from "../types/dashboard";

export function useFacultyDashboard(facultyId: string | undefined) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<FacultyDashboardData | null>(null);

  const load = useCallback(async () => {
    if (!facultyId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    const res = await apiRequest<FacultyDashboardData>(
      `/faculty/dashboard/${facultyId}`,
    );
    if (res.success && res.data) {
      setData(res.data);
    } else {
      setError(res.error ?? "Failed to load faculty dashboard");
    }
    setLoading(false);
  }, [facultyId]);

  useEffect(() => {
    load();
  }, [load]);

  return { loading, error, data, refresh: load };
}

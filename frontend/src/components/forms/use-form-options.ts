import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import type {
  CourseOption,
  DepartmentOption,
  FacultyOption,
  StudentOption,
} from "./schemas";

export function useDepartments() {
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<DepartmentOption[]>("/departments")
      .then((res) => {
        if (res.success && res.data) setDepartments(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { departments, loading };
}

export function useStudents() {
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<StudentOption[]>("/students")
      .then((res) => {
        if (res.success && res.data) setStudents(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { students, loading };
}

export function useFaculty() {
  const [faculty, setFaculty] = useState<FacultyOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<FacultyOption[]>("/faculty")
      .then((res) => {
        if (res.success && res.data) setFaculty(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { faculty, loading };
}

export function useCourses(facultyId?: string) {
  const [courses, setCourses] = useState<CourseOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = facultyId ? `?facultyId=${facultyId}` : "";
    // apiRequest<CourseOption[]>(`/courses${query}`)
    apiRequest<CourseOption[]>(
      `http://localhost:4000/api/faculty/courses/${query}`,
    )
      .then((res) => {
        console.log("COURSES", res.data, "faculty-id", query);
        if (res.success && res.data) setCourses(res.data);
      })
      .finally(() => setLoading(false));
  }, [facultyId]);

  return { courses, loading };
}

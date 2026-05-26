import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { Badge } from "../ui/badge";
import { apiRequest } from "../../lib/api";
import { CourseDetailSheet } from "../courses/course-detail-sheet";

type FacultyDetail = {
  id: string;
  fullName: string;
  employeeId: string;
  jobTitle: string;
  experienceYears: number;
  avgRating: number;
  department: { name: string; code: string } | null;
  user: { email: string; isActive: boolean };
  courses: {
    id: string;
    code: string;
    name: string;
    semester: string;
    credits: number;
    _count: { enrollments: number; assignments: number };
  }[];
  researchProjects: { id: string; title: string; status: string }[];
  publications: { id: string; title: string; year: number; journal: string | null }[];
};

export function FacultyDetailSheet({
  facultyId,
  open,
  onOpenChange,
  onChanged,
}: {
  facultyId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged?: () => void;
}) {
  const [faculty, setFaculty] = useState<FacultyDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [courseId, setCourseId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!facultyId) return;
    setLoading(true);
    const res = await apiRequest<FacultyDetail>(`/faculty/${facultyId}/detail`);
    if (res.success && res.data) setFaculty(res.data);
    else toast.error(res.error);
    setLoading(false);
  }, [facultyId]);

  useEffect(() => {
    if (open && facultyId) load();
  }, [open, facultyId, load]);

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto p-0">
          <SheetHeader className="border-b p-4 pr-12">
            <SheetTitle className="text-left">{faculty?.fullName ?? "Faculty"}</SheetTitle>
            <SheetDescription className="text-left">
              {faculty?.employeeId} · {faculty?.jobTitle}
            </SheetDescription>
          </SheetHeader>

          {loading || !faculty ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <div className="p-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">★ {faculty.avgRating.toFixed(1)}</Badge>
                <Badge variant="outline">{faculty.experienceYears} yrs exp.</Badge>
                <Badge variant="outline">{faculty.department?.name}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{faculty.user.email}</p>

              <div>
                <h4 className="font-medium mb-2">Courses ({faculty.courses.length})</h4>
                <div className="space-y-2">
                  {faculty.courses.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="w-full text-left p-3 border rounded-lg hover:bg-accent"
                      onClick={() => setCourseId(c.id)}
                    >
                      <p className="font-medium">{c.code}: {c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c._count.enrollments} students · {c._count.assignments} assignments
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {faculty.researchProjects.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Research</h4>
                  {faculty.researchProjects.map((p) => (
                    <div key={p.id} className="p-2 border rounded text-sm mb-1">
                      {p.title} <Badge variant="outline" className="ml-1">{p.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>

      <CourseDetailSheet
        courseId={courseId}
        open={!!courseId}
        onOpenChange={(o) => !o && setCourseId(null)}
        mode="admin"
        facultyId={facultyId ?? undefined}
        onChanged={() => {
          load();
          onChanged?.();
        }}
      />
    </>
  );
}

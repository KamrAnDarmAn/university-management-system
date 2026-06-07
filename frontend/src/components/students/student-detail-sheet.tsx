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
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { apiRequest } from "../../lib/api";
import { CourseDetailSheet } from "../courses/course-detail-sheet";
import { PayFeeDialog } from "./pay-fee";

type StudentDetail = {
  id: string;
  fullName: string;
  studentId: string;
  currentSemester: string;
  academicYear: string;
  cgpa: number;
  completedCredits: number;
  phone: string | null;
  address: string | null;
  department: { name: string; code: string } | null;
  user: { id: string; email: string; isActive: boolean };
  enrollments: {
    id: string;
    courseId: string;
    semester: string;
    course: { id: string; code: string; name: string; semester: string };
  }[];
  feePayments: {
    id: string;
    type: string;
    amount: number;
    status: string;
    semester: string;
  }[];
  results: {
    id: string;
    grade: string;
    semester: string;
    course: { code: string; name: string };
  }[];
};

export function StudentDetailSheet({
  studentId,
  open,
  onOpenChange,
  onChanged,
}: {
  studentId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged?: () => void;
}) {
  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [courseId, setCourseId] = useState<string | null>(null);
  const [enrollmentId, setEnrollmentId] = useState<string | undefined>();
  const [selectPayFree, setSelectPayFree] = useState<any>(null)

  const load = useCallback(async () => {
    if (!studentId) return;
    setLoading(true);
    const res = await apiRequest<StudentDetail>(`/students/${studentId}/detail`);
    if (res.success && res.data) setStudent(res.data);
    else toast.error(res.error);
    setLoading(false);
  }, [studentId]);

  useEffect(() => {
    if (open && studentId) load();
  }, [open, studentId, load]);

  const toggleActive = async () => {
    if (!student) return;
    const res = await apiRequest(`/students/${student.id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ isActive: !student.user.isActive }),
    });
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    toast.success("Status updated");
    load();
    onChanged?.();
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto p-0">
          <SheetHeader className="border-b p-4 pr-12">
            <SheetTitle className="text-left">{student?.fullName ?? "Student"}</SheetTitle>
            <SheetDescription className="text-left">
              {student?.studentId} · {student?.department?.name}
            </SheetDescription>
          </SheetHeader>

          {loading || !student ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <div className="p-4 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge className={student.user.isActive ? "bg-green-500" : "bg-red-500"}>
                  {student.user.isActive ? "Active" : "Inactive"}
                </Badge>
                <Badge variant="outline">CGPA {student.cgpa.toFixed(2)}</Badge>
                <Badge variant="outline">{student.academicYear}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{student.user.email}</p>

              <Tabs defaultValue="courses" className='flex flex-col'>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="courses">Courses</TabsTrigger>
                  <TabsTrigger value="fees">Fees</TabsTrigger>
                  <TabsTrigger value="results">Results</TabsTrigger>
                </TabsList>

                <TabsContent value="courses" className="space-y-2 mt-3">
                  {student.enrollments.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      className="w-full text-left p-3 border rounded-lg hover:bg-accent transition-colors"
                      onClick={() => {
                        setCourseId(e.course.id);
                        setEnrollmentId(e.id);
                      }}
                    >
                      <p className="font-medium">{e.course.code}: {e.course.name}</p>
                      <p className="text-xs text-muted-foreground">{e.semester}</p>
                    </button>
                  ))}
                </TabsContent>

                <TabsContent value="fees" className="space-y-2 mt-3">
                  {student.feePayments.map((f) => (
                    <div key={f.id} className="flex justify-between p-3 border rounded-lg text-sm">
                      <span>{f.type.replace(/_/g, " ")}</span>
                      <span>
                        ৳{f.amount.toLocaleString()}{" "}
                        <Badge variant="outline" className="ml-1">{f.status}</Badge>
                      </span>
                    </div>
                  ))}
                  <Button
                    className='w-full'
                    onClick={() => setSelectPayFree(student)}>Pay free</Button>
                </TabsContent>

                <TabsContent value="results" className="space-y-2 mt-3">
                  {student.results.map((r) => (
                    <div key={r.id} className="flex justify-between p-3 border rounded-lg">
                      <span className="text-sm">{r.course.code}: {r.course.name}</span>
                      <Badge>{r.grade}</Badge>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>

              <Button variant="outline" className="w-full" onClick={toggleActive}>
                {student.user.isActive ? "Deactivate account" : "Activate account"}
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <CourseDetailSheet
        courseId={courseId}
        open={!!courseId}
        onOpenChange={(o) => !o && setCourseId(null)}
        mode="admin"
        onChanged={() => {
          load();
          onChanged?.();
        }}
      />

      <PayFeeDialog
        student={selectPayFree}
        open={!!selectPayFree}
        onOpenChange={(o) => !o && setSelectPayFree(null)}
      />
    </>
  );
}

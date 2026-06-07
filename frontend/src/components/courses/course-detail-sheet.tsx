import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  BookOpen,
  Calendar,
  Loader2,
  Plus,
  Trash2,
  UserMinus,
  Users,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { apiRequest } from "../../lib/api";
import type { CourseDetail } from "../../types/course";
import { ConfirmDialog } from "../shared/confirm-dialog";
import { useStudents } from "../forms/use-form-options";
import { CreateAssignmentInline } from "../forms/create-assignment-form";
import { AssignmentDetailDialog } from "../assignments/assignment-detail-dialog";

export type CourseDetailMode = "faculty" | "student" | "admin";

type CourseDetailSheetProps = {
  courseId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: CourseDetailMode;
  facultyId?: string;
  studentEnrollmentId?: string;
  onChanged?: () => void;
};

export function CourseDetailSheet({
  courseId,
  open,
  onOpenChange,
  mode,
  facultyId,
  studentEnrollmentId,
  onChanged,
}: CourseDetailSheetProps) {
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [addStudentId, setAddStudentId] = useState("");
  const [enrolling, setEnrolling] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<
    | { type: "course" }
    | { type: "enrollment"; id: string; name: string }
    | { type: "assignment"; id: string; title: string }
    | null
  >(null);
  const [deleting, setDeleting] = useState(false);
  const [selectAssignment, setSelectAssignment] = useState<null | any>();

  const canManage = mode === "faculty" || mode === "admin";
  const { students: allStudents } = useStudents();

  const loadCourse = useCallback(async () => {
    if (!courseId) return;
    setLoading(true);
    const res = await apiRequest<CourseDetail>(`/courses/${courseId}`);
    if (res.success && res.data) {
      setCourse(res.data);
    } else {
      toast.error(res.error ?? "Failed to load course");
    }
    setLoading(false);
  }, [courseId]);

  useEffect(() => {
    if (open && courseId) loadCourse();
  }, [open, courseId, loadCourse]);

  const enrolledIds = new Set(course?.enrollments.map((e) => e.studentId) ?? []);
  const availableStudents = allStudents.filter((s) => !enrolledIds.has(s.id));

  const handleEnroll = async () => {
    if (!course || !addStudentId) return;
    setEnrolling(true);
    const res = await apiRequest("/enrollments", {
      method: "POST",
      body: JSON.stringify({
        studentId: addStudentId,
        courseId: course.id,
        semester: course.semester,
        status: "ACTIVE",
      }),
    });
    setEnrolling(false);
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    toast.success("Student enrolled");
    setAddStudentId("");
    await loadCourse();
    onChanged?.();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    let res;
    if (deleteTarget.type === "course") {
      res = await apiRequest(`/courses/${courseId}`, { method: "DELETE" });
    } else if (deleteTarget.type === "enrollment") {
      res = await apiRequest(`/enrollments/${deleteTarget.id}`, {
        method: "DELETE",
      });
    } else {
      res = await apiRequest(`/assignments/${deleteTarget.id}`, {
        method: "DELETE",
      });
    }
    setDeleting(false);
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    toast.success("Removed successfully");
    setDeleteTarget(null);
    if (deleteTarget.type === "course") {
      onOpenChange(false);
      onChanged?.();
      return;
    }
    await loadCourse();
    onChanged?.();
  };

  const handleDropCourse = async () => {
    if (!studentEnrollmentId) return;
    setDeleting(true);
    const res = await apiRequest(`/enrollments/${studentEnrollmentId}`, {
      method: "DELETE",
    });
    setDeleting(false);
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    toast.success("Dropped course");
    onOpenChange(false);
    onChanged?.();
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-xl overflow-y-auto p-0"
        >
          <SheetHeader className="border-b bg-muted/30 p-4 pr-12">
            <SheetTitle className="text-left">
              {course ? `${course.code}: ${course.name}` : "Course details"}
            </SheetTitle>
            <SheetDescription className="text-left">
              {course?.semester} · {course?.credits} credits
            </SheetDescription>
          </SheetHeader>

          {loading || !course ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Instructor</p>
                  <p className="font-medium">{course.faculty.fullName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Department</p>
                  <p className="font-medium">
                    {course.department?.name ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Schedule</p>
                  <p className="font-medium">{course.schedule ?? "TBA"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Enrolled</p>
                  <p className="font-medium">{course.counts.enrollments} students</p>
                </div>
              </div>
              {course.description && (
                <p className="text-sm text-muted-foreground border rounded-lg p-3">
                  {course.description}
                </p>
              )}

              <Tabs defaultValue="students" className="w-full flex flex-col">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="students">
                    <Users className="h-4 w-4 mr-1" />
                    Students ({course.enrollments.length})
                  </TabsTrigger>
                  <TabsTrigger value="assignments">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Assignments ({course.assignments.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="students" className="space-y-4 mt-4">
                  {canManage && (
                    <div className="flex flex-col gap-2 p-3 border rounded-lg bg-muted/20">
                      <div className="flex-1 space-y-1 ">
                        <Label>Add student</Label>
                        <Select
                          value={addStudentId || null}
                          onValueChange={setAddStudentId}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select student" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableStudents.map((s) => (
                              <SelectItem key={s.id} value={s.id}>
                                {s.fullName} ({s.studentId})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        className="sm:self-end w-full"
                        disabled={!addStudentId || enrolling}
                        onClick={handleEnroll}
                      >
                        {enrolling ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <Plus className="h-4 w-4 mr-1" />
                            Enroll
                          </>
                        )}
                      </Button>
                    </div>
                  )}

                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {course.enrollments.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-6">
                        No students enrolled
                      </p>
                    ) : (
                      course.enrollments.map((e) => (
                        <div
                          key={e.id}
                          className="flex items-center justify-between gap-2 p-3 border rounded-lg"
                        >
                          <div className="min-w-0">
                            <p className="font-medium truncate">{e.student.fullName}</p>
                            <p className="text-xs text-muted-foreground">
                              {e.student.studentId} · {e.student.user.email}
                            </p>
                          </div>
                          {canManage && (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="text-destructive shrink-0"
                              onClick={() =>
                                setDeleteTarget({
                                  type: "enrollment",
                                  id: e.id,
                                  name: e.student.fullName,
                                })
                              }
                            >
                              <UserMinus className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="assignments" className="space-y-4 mt-4">
                  {canManage && (
                    <CreateAssignmentInline
                      defaultFacultyId={facultyId ?? course.facultyId}
                      defaultCourseId={course.id}
                      onSuccess={() => {
                        loadCourse();
                        onChanged?.();
                      }}
                    />
                  )}

                  <div className="space-y-2 max-h-90 overflow-y-auto">
                    {course.assignments.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-6">
                        No assignments yet
                      </p>
                    ) : (
                      course.assignments.map((a) => (
                        <div
                          key={a.id}
                          className="p-3 border rounded-lg space-y-1 cursor-pointer"
                          onClick={() => setSelectAssignment(a)}
                        >
                          <div className="flex items-start justify-between gap-2" >
                            <p className="font-medium">{a.title}</p>
                            {canManage && (
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="text-destructive shrink-0"
                                onClick={() =>
                                  setDeleteTarget({
                                    type: "assignment",
                                    id: a.id,
                                    title: a.title,
                                  })
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Due {new Date(a.dueDate).toLocaleString()}
                          </p>
                          {a.maxMarks != null && (
                            <Badge variant="outline">Max {a.maxMarks} marks</Badge>
                          )}
                          {a.description && (
                            <p className="text-sm text-muted-foreground pt-1">
                              {a.description}
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex flex-col gap-2 pt-4 border-t">
                {mode === "student" && studentEnrollmentId && (
                  <Button
                    variant="destructive"
                    onClick={() =>
                      setDeleteTarget({ type: "enrollment", id: studentEnrollmentId, name: "this course" })
                    }
                  >
                    Drop Course
                  </Button>
                )}
                {canManage && (
                  <Button
                    variant="destructive"
                    onClick={() => setDeleteTarget({ type: "course" })}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Course
                  </Button>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
        title={
          deleteTarget?.type === "course"
            ? "Delete course?"
            : deleteTarget?.type === "assignment"
              ? "Delete assignment?"
              : "Remove student?"
        }
        description={
          deleteTarget?.type === "course"
            ? "This will permanently delete the course and all enrollments, assignments, attendance, and results."
            : deleteTarget?.type === "assignment"
              ? `Delete "${deleteTarget.title}"?`
              : `Remove ${deleteTarget?.name} from this course?`
        }
        confirmLabel={
          deleteTarget?.type === "course"
            ? "Delete course"
            : deleteTarget?.type === "assignment"
              ? "Delete"
              : mode === "student"
                ? "Drop course"
                : "Remove"
        }
        loading={deleting}
        onConfirm={async () => {
          if (mode === "student" && studentEnrollmentId && deleteTarget?.type === "enrollment") {
            await handleDropCourse();
            setDeleteTarget(null);
          } else {
            await handleConfirmDelete();
          }
        }}
      />

      <AssignmentDetailDialog
        assignment={selectAssignment}
        open={!!selectAssignment}
        onOpenChange={setSelectAssignment}
      />
    </>
  );
}

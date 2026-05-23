import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { UserCheck } from "lucide-react";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import {
  markAttendanceSchema,
  type MarkAttendanceFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useCourses, useStudents } from "./use-form-options";

const statusOptions = [
  { value: "PRESENT", label: "Present" },
  { value: "ABSENT", label: "Absent" },
  { value: "LATE", label: "Late" },
];

function MarkAttendanceFormBody({ onSuccess }: { onSuccess?: () => void }) {
  const { students, loading: studentsLoading } = useStudents();
  const { courses, loading: coursesLoading } = useCourses();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<MarkAttendanceFormValues>({
    resolver: zodResolver(markAttendanceSchema),
    defaultValues: {
      studentId: "",
      courseId: "",
      date: new Date().toISOString().slice(0, 10),
      status: "PRESENT",
      remarks: "",
    },
  });

  const onSubmit = async (values: MarkAttendanceFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/attendances", {
        method: "POST",
        body: JSON.stringify({
          ...values,
          remarks: values.remarks || null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Attendance recorded");
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Attendance record">
        <FormSelect
          control={form.control}
          name="studentId"
          label="Student"
          options={students.map((s) => ({
            value: s.id,
            label: `${s.fullName} (${s.studentId})`,
          }))}
          disabled={studentsLoading}
        />
        <FormSelect
          control={form.control}
          name="courseId"
          label="Course"
          options={courses.map((c) => ({
            value: c.id,
            label: `${c.code} — ${c.name}`,
          }))}
          disabled={coursesLoading}
        />
        <FormInput control={form.control} name="date" label="Date" type="date" />
        <FormSelect
          control={form.control}
          name="status"
          label="Status"
          options={statusOptions}
        />
        <FormTextarea
          control={form.control}
          name="remarks"
          label="Remarks"
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Save attendance" />
    </form>
  );
}

export function MarkAttendanceForm({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button variant="outline" className="w-full justify-start">
            <UserCheck className="h-4 w-4 mr-2" />
            Mark Attendance
          </Button>
        )
      }
      title="Mark attendance"
      description="Record attendance for a student in a course."
    >
      <MarkAttendanceFormBody onSuccess={() => setOpen(false)} />
    </FormDialog>
  );
}

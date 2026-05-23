import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import {
  createAssignmentSchema,
  type CreateAssignmentFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useCourses, useFaculty } from "./use-form-options";

function CreateAssignmentFormBody({
  defaultFacultyId,
  onSuccess,
}: {
  defaultFacultyId?: string;
  onSuccess?: () => void;
}) {
  const { faculty, loading: facultyLoading } = useFaculty();
  const facultyId = defaultFacultyId ?? "";
  const { courses, loading: courseLoading } = useCourses(
    facultyId || undefined,
  );
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<CreateAssignmentFormValues>({
    resolver: zodResolver(createAssignmentSchema),
    defaultValues: {
      title: "",
      courseId: "",
      facultyId: defaultFacultyId ?? "",
      dueDate: "",
      description: "",
      maxMarks: 100,
    },
  });

  const selectedFacultyId = form.watch("facultyId");
  const { courses: facultyCourses } = useCourses(
    selectedFacultyId || undefined,
  );
  const courseOptions = (selectedFacultyId ? facultyCourses : courses).map(
    (c) => ({
      value: c.id,
      label: `${c.code} — ${c.name}`,
    }),
  );

  const onSubmit = async (values: CreateAssignmentFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/assignments", {
        method: "POST",
        body: JSON.stringify({
          ...values,
          description: values.description || null,
          maxMarks: values.maxMarks ?? null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Assignment created");
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Assignment">
        <FormInput control={form.control} name="title" label="Title" className="sm:col-span-2" />
        <FormSelect
          control={form.control}
          name="facultyId"
          label="Faculty"
          options={faculty.map((f) => ({
            value: f.id,
            label: f.fullName,
          }))}
          disabled={facultyLoading || !!defaultFacultyId}
        />
        <FormSelect
          control={form.control}
          name="courseId"
          label="Course"
          options={courseOptions}
          disabled={courseLoading}
        />
        <FormInput control={form.control} name="dueDate" label="Due date" type="datetime-local" />
        <FormInput control={form.control} name="maxMarks" label="Max marks" type="number" />
        <FormTextarea
          control={form.control}
          name="description"
          label="Description"
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Create assignment" />
    </form>
  );
}

export function CreateAssignmentForm({
  trigger,
  defaultFacultyId,
}: {
  trigger?: React.ReactNode;
  defaultFacultyId?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button variant="outline" className="w-full justify-start">
            Create Assignment
          </Button>
        )
      }
      title="Create assignment"
      description="Links assignment to course and faculty."
    >
      <CreateAssignmentFormBody
        defaultFacultyId={defaultFacultyId}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

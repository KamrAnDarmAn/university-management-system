import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import { addCourseSchema, type AddCourseFormValues } from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useDepartments, useFaculty } from "./use-form-options";

const defaultValues: AddCourseFormValues = {
  code: "",
  name: "",
  credits: 3,
  semester: "Spring 2026",
  schedule: "",
  description: "",
  facultyId: "",
  departmentId: "",
};

function AddCourseFormBody({
  defaultFacultyId,
  onSuccess,
}: {
  defaultFacultyId?: string;
  onSuccess?: () => void;
}) {
  const { departments, loading: deptLoading } = useDepartments();
  const { faculty, loading: facultyLoading } = useFaculty();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AddCourseFormValues>({
    resolver: zodResolver(addCourseSchema),
    defaultValues: {
      ...defaultValues,
      facultyId: defaultFacultyId ?? "",
    },
  });

  const onSubmit = async (values: AddCourseFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/courses", {
        method: "POST",
        body: JSON.stringify({
          ...values,
          description: values.description || null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Course created successfully");
      form.reset({ ...defaultValues, facultyId: defaultFacultyId ?? "" });
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Course details">
        <FormInput control={form.control} name="code" label="Course code" placeholder="CSE401" />
        <FormInput control={form.control} name="name" label="Course name" />
        <FormInput control={form.control} name="credits" label="Credits" type="number" />
        <FormInput control={form.control} name="semester" label="Semester" />
        <FormInput
          control={form.control}
          name="schedule"
          label="Schedule"
          placeholder="TTH 15:00-16:30"
          className="sm:col-span-2"
        />
        <FormTextarea
          control={form.control}
          name="description"
          label="Description"
          className="sm:col-span-2"
        />
      </FormSection>

      <FormSection title="Assignments">
        <FormSelect
          control={form.control}
          name="facultyId"
          label="Instructor"
          options={faculty.map((f) => ({
            value: f.id,
            label: `${f.fullName} (${f.employeeId})`,
          }))}
          disabled={facultyLoading || !!defaultFacultyId}
        />
        <FormSelect
          control={form.control}
          name="departmentId"
          label="Department"
          options={departments.map((d) => ({
            value: d.id,
            label: `${d.code} — ${d.name}`,
          }))}
          disabled={deptLoading}
        />
      </FormSection>

      <FormActions isSubmitting={submitting} submitLabel="Create course" />
    </form>
  );
}

export function AddCourseForm({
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
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
            Add New Course
          </Button>
        )
      }
      title="Add new course"
      description="Creates a course linked to faculty and department."
    >
      <AddCourseFormBody
        defaultFacultyId={defaultFacultyId}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

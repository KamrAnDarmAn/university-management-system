import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { registerUser } from "../../lib/api";
import { addFacultySchema, type AddFacultyFormValues } from "./schemas";
import { FormInput, FormSection, FormSelect } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useDepartments } from "./use-form-options";

const priorityOptions = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
];

const defaultValues: AddFacultyFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
  fullName: "",
  jobTitle: "Associate Professor",
  departmentId: "",
  experienceYears: 0,
  profilePicture: "",
  avgRating: 0,
  taskTitle: "",
  taskDueDate: "",
  taskPriority: "MEDIUM",
};

function AddFacultyFormBody({ onSuccess }: { onSuccess?: () => void }) {
  const { departments, loading } = useDepartments();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AddFacultyFormValues>({
    resolver: zodResolver(addFacultySchema),
    defaultValues,
  });

  const onSubmit = async (values: AddFacultyFormValues) => {
    setSubmitting(true);
    try {
      const upcomingTasks =
        values.taskTitle && values.taskDueDate
          ? [
              {
                title: values.taskTitle,
                dueDate: values.taskDueDate,
                priority: values.taskPriority ?? "MEDIUM",
              },
            ]
          : undefined;

      const profileData: Record<string, unknown> = {
        fullName: values.fullName,
        jobTitle: values.jobTitle,
        departmentId: values.departmentId,
        experienceYears: values.experienceYears,
        avgRating: values.avgRating,
        ...(values.profilePicture && { profilePicture: values.profilePicture }),
        ...(upcomingTasks && { upcomingTasks }),
      };

      const reg = await registerUser({
        email: values.email,
        password: values.password,
        role: "FACULTY",
        profileData,
      });

      if (!reg.success) {
        toast.error(reg.error);
        return;
      }

      toast.success("Faculty member registered successfully");
      form.reset(defaultValues);
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  const deptOptions = departments.map((d) => ({
    value: d.id,
    label: `${d.code} — ${d.name}`,
  }));

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Account credentials">
        <FormInput control={form.control} name="email" label="Email" type="email" />
        <FormInput control={form.control} name="password" label="Password" type="password" />
        <FormInput
          control={form.control}
          name="confirmPassword"
          label="Confirm password"
          type="password"
          className="sm:col-span-2"
        />
      </FormSection>

      <FormSection title="Faculty profile">
        <FormInput control={form.control} name="fullName" label="Full name" />
        <FormInput control={form.control} name="jobTitle" label="Job title" />
        <FormSelect
          control={form.control}
          name="departmentId"
          label="Department"
          options={deptOptions}
          disabled={loading}
        />
        <FormInput
          control={form.control}
          name="experienceYears"
          label="Years of experience"
          type="number"
        />
        <FormInput
          control={form.control}
          name="avgRating"
          label="Initial rating"
          type="number"
        />
        <FormInput
          control={form.control}
          name="profilePicture"
          label="Profile picture URL"
          className="sm:col-span-2"
        />
      </FormSection>

      <FormSection
        title="Upcoming task (optional)"
        description="Stored as JSON on the faculty record"
      >
        <FormInput control={form.control} name="taskTitle" label="Task title" />
        <FormInput control={form.control} name="taskDueDate" label="Due date" type="date" />
        <FormSelect
          control={form.control}
          name="taskPriority"
          label="Priority"
          options={priorityOptions}
        />
      </FormSection>

      <FormActions isSubmitting={submitting} submitLabel="Add faculty" />
    </form>
  );
}

export function AddFacultyForm({
  trigger,
  onSubmitted,
}: {
  trigger?: React.ReactNode;
  onSubmitted?: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button className="bg-linear-to-r from-purple-600 to-pink-600">
            Add Faculty
          </Button>
        )
      }
      title="Add new faculty member"
      description="Register faculty with linked user account and department assignment."
    >
      <AddFacultyFormBody onSuccess={() => { setOpen(false); onSubmitted?.(); }} />
    </FormDialog>
  );
}

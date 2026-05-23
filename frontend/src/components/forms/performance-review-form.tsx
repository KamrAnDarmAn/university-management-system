import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import {
  performanceReviewSchema,
  type PerformanceReviewFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useFaculty } from "./use-form-options";

function PerformanceReviewFormBody({ onSuccess }: { onSuccess?: () => void }) {
  const { faculty, loading } = useFaculty();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<PerformanceReviewFormValues>({
    resolver: zodResolver(performanceReviewSchema),
    defaultValues: {
      facultyId: "",
      avgRating: 4,
      jobTitle: "",
      experienceYears: 0,
      notes: "",
    },
  });

  const selectedId = form.watch("facultyId");

  useEffect(() => {
    const selected = faculty.find((f) => f.id === selectedId);
    if (selected) {
      form.setValue("jobTitle", selected.jobTitle);
    }
  }, [selectedId, faculty, form]);

  const onSubmit = async (values: PerformanceReviewFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest(`/faculty/${values.facultyId}/review`, {
        method: "PATCH",
        body: JSON.stringify({
          avgRating: values.avgRating,
          jobTitle: values.jobTitle,
          experienceYears: values.experienceYears,
          notes: values.notes,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Performance review saved");
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Faculty performance review">
        <FormSelect
          control={form.control}
          name="facultyId"
          label="Faculty member"
          options={faculty.map((f) => ({
            value: f.id,
            label: `${f.fullName} (${f.employeeId})`,
          }))}
          disabled={loading}
          className="sm:col-span-2"
        />
        <FormInput control={form.control} name="avgRating" label="Rating (0–5)" type="number" />
        <FormInput control={form.control} name="experienceYears" label="Experience (years)" type="number" />
        <FormInput control={form.control} name="jobTitle" label="Job title" className="sm:col-span-2" />
        <FormTextarea
          control={form.control}
          name="notes"
          label="Review notes"
          rows={4}
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Save review" />
    </form>
  );
}

export function PerformanceReviewForm({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? <Button variant="outline">Performance Review</Button>
      }
      title="Faculty performance review"
      description="Update faculty metrics and log review activity."
    >
      <PerformanceReviewFormBody onSuccess={() => setOpen(false)} />
    </FormDialog>
  );
}

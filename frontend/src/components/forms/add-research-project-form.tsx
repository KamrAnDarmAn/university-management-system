import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { PlusCircle } from "lucide-react";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import {
  researchProjectSchema,
  type ResearchProjectFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useFaculty } from "./use-form-options";

const statusOptions = [
  { value: "PROPOSAL", label: "Proposal" },
  { value: "ONGOING", label: "Ongoing" },
  { value: "COMPLETED", label: "Completed" },
];

function AddResearchProjectFormBody({
  defaultFacultyId,
  onSuccess,
}: {
  defaultFacultyId?: string;
  onSuccess?: () => void;
}) {
  const { faculty, loading } = useFaculty();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ResearchProjectFormValues>({
    resolver: zodResolver(researchProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "ONGOING",
      startDate: "",
      endDate: "",
      collaborations: 0,
      facultyId: defaultFacultyId ?? "",
    },
  });

  const onSubmit = async (values: ResearchProjectFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/research-projects", {
        method: "POST",
        body: JSON.stringify({
          ...values,
          description: values.description || null,
          endDate: values.endDate || null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Research project added");
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Project details">
        <FormInput control={form.control} name="title" label="Title" className="sm:col-span-2" />
        <FormSelect
          control={form.control}
          name="status"
          label="Status"
          options={statusOptions}
        />
        <FormInput
          control={form.control}
          name="collaborations"
          label="Collaborations count"
          type="number"
        />
        <FormInput control={form.control} name="startDate" label="Start date" type="date" />
        <FormInput control={form.control} name="endDate" label="End date (optional)" type="date" />
        <FormTextarea
          control={form.control}
          name="description"
          label="Description"
          className="sm:col-span-2"
        />
        <FormSelect
          control={form.control}
          name="facultyId"
          label="Lead faculty"
          options={faculty.map((f) => ({
            value: f.id,
            label: f.fullName,
          }))}
          disabled={loading || !!defaultFacultyId}
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Add project" />
    </form>
  );
}

export function AddResearchProjectForm({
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
          <Button className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-pink-600">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add New Research Project
          </Button>
        )
      }
      title="Add research project"
      description="Creates a research project linked to faculty."
    >
      <AddResearchProjectFormBody
        defaultFacultyId={defaultFacultyId}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

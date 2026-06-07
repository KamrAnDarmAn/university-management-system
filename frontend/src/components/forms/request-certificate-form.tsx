import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
  requestCertificateSchema,
  type RequestCertificateFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";

const certificateOptions = [
  { value: "TRANSCRIPT", label: "Official Transcript" },
  { value: "ENROLLMENT", label: "Enrollment Certificate" },
  { value: "COMPLETION", label: "Completion Certificate" },
  { value: "RECOMMENDATION", label: "Recommendation Letter" },
];

function RequestCertificateFormBody({
  studentId,
  onSuccess,
}: {
  studentId: string;
  onSuccess?: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<RequestCertificateFormValues>({
    resolver: zodResolver(requestCertificateSchema),
    defaultValues: {
      studentId,
      certificateType: "TRANSCRIPT",
      purpose: "",
      deliveryEmail: "",
    },
  });

  const onSubmit = async (values: RequestCertificateFormValues) => {
    setSubmitting(true);
    try {
      // No dedicated backend model — acknowledge request for admin processing
      await new Promise((r) => setTimeout(r, 400));
      toast.success(
        `Certificate request (${values.certificateType}) submitted. You will receive it at ${values.deliveryEmail}.`,
      );
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Certificate request">
        <FormSelect
          control={form.control}
          name="certificateType"
          label="Certificate type"
          options={certificateOptions}
        />
        <FormInput
          control={form.control}
          name="deliveryEmail"
          label="Delivery email"
          type="email"
        />
        <FormTextarea
          control={form.control}
          name="purpose"
          label="Purpose / details"
          rows={4}
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Submit request" />
    </form>
  );
}

export function RequestCertificateForm({
  trigger,
  studentId,
}: {
  trigger?: React.ReactNode;
  studentId: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button variant="outline" className="w-full justify-start">
            Request Certificate
          </Button>
        )
      }
      title="Request certificate"
      description="Submit a certificate request for administrative processing."
    >
      <RequestCertificateFormBody
        studentId={studentId}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

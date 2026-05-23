import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import { payFeeSchema, type PayFeeFormValues } from "./schemas";
import { FormInput, FormSection, FormSelect } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";

const feeTypeOptions = [
  { value: "SEMESTER_FEE", label: "Semester Fee" },
  { value: "EXAM_FEE", label: "Exam Fee" },
  { value: "LIBRARY_FEE", label: "Library Fee" },
  { value: "LAB_FEE", label: "Lab Fee" },
];

const statusOptions = [
  { value: "PENDING", label: "Pending" },
  { value: "PAID", label: "Paid" },
  { value: "OVERDUE", label: "Overdue" },
  { value: "REFUNDED", label: "Refunded" },
];

function PayFeeFormBody({
  studentId,
  defaultSemester,
  onSuccess,
}: {
  studentId: string;
  defaultSemester?: string;
  onSuccess?: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<PayFeeFormValues>({
    resolver: zodResolver(payFeeSchema),
    defaultValues: {
      studentId,
      semester: defaultSemester ?? "Spring 2026",
      amount: 1500,
      type: "SEMESTER_FEE",
      status: "PAID",
      transactionId: "",
      paidAt: new Date().toISOString().slice(0, 16),
    },
  });

  const status = form.watch("status");

  const onSubmit = async (values: PayFeeFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/fee-payments", {
        method: "POST",
        body: JSON.stringify({
          studentId: values.studentId,
          semester: values.semester,
          amount: values.amount,
          type: values.type,
          status: values.status,
          transactionId: values.transactionId || null,
          paidAt: values.status === "PAID" ? values.paidAt || new Date().toISOString() : null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Payment recorded");
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Payment details">
        <FormInput control={form.control} name="semester" label="Semester" />
        <FormInput control={form.control} name="amount" label="Amount" type="number" />
        <FormSelect
          control={form.control}
          name="type"
          label="Fee type"
          options={feeTypeOptions}
        />
        <FormSelect
          control={form.control}
          name="status"
          label="Status"
          options={statusOptions}
        />
        <FormInput
          control={form.control}
          name="transactionId"
          label="Transaction ID"
          className="sm:col-span-2"
        />
        {status === "PAID" && (
          <FormInput
            control={form.control}
            name="paidAt"
            label="Paid at"
            type="datetime-local"
            className="sm:col-span-2"
          />
        )}
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Submit payment" />
    </form>
  );
}

export function PayFeeForm({
  trigger,
  studentId,
  defaultSemester,
}: {
  trigger?: React.ReactNode;
  studentId: string;
  defaultSemester?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button size="sm" className="bg-gradient-to-r from-green-600 to-blue-600">
            Pay Now
          </Button>
        )
      }
      title="Pay fee"
      description="Record a fee payment linked to your student account."
    >
      <PayFeeFormBody
        studentId={studentId}
        defaultSemester={defaultSemester}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

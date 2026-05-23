import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import {
  updateProfileSchema,
  type UpdateProfileFormValues,
} from "./schemas";
import { FormInput, FormSection, FormSelect } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useDepartments } from "./use-form-options";

type UpdateProfileFormProps = {
  trigger?: React.ReactNode;
  studentId: string;
  defaultValues?: Partial<UpdateProfileFormValues>;
};

function UpdateProfileFormBody({
  studentId,
  defaultValues,
  onSuccess,
}: {
  studentId: string;
  defaultValues?: Partial<UpdateProfileFormValues>;
  onSuccess?: () => void;
}) {
  const { departments, loading } = useDepartments();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<UpdateProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      studentId,
      fullName: "",
      departmentId: "",
      phone: "",
      address: "",
      dateOfBirth: "",
      profilePicture: "",
      ...defaultValues,
    },
  });

  const onSubmit = async (values: UpdateProfileFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest(`/students/${studentId}`, {
        method: "PATCH",
        body: JSON.stringify({
          fullName: values.fullName,
          departmentId: values.departmentId || null,
          phone: values.phone || null,
          address: values.address || null,
          dateOfBirth: values.dateOfBirth || null,
          profilePicture: values.profilePicture || null,
        }),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Profile updated");
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Personal information">
        <FormInput control={form.control} name="fullName" label="Full name" />
        <FormSelect
          control={form.control}
          name="departmentId"
          label="Department"
          options={[
            { value: "", label: "— No change —" },
            ...departments.map((d) => ({
              value: d.id,
              label: `${d.code} — ${d.name}`,
            })),
          ]}
          disabled={loading}
        />
        <FormInput control={form.control} name="phone" label="Phone" />
        <FormInput control={form.control} name="dateOfBirth" label="Date of birth" type="date" />
        <FormInput
          control={form.control}
          name="address"
          label="Address"
          className="sm:col-span-2"
        />
        <FormInput
          control={form.control}
          name="profilePicture"
          label="Profile picture URL"
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Save changes" />
    </form>
  );
}

export function UpdateProfileForm({
  trigger,
  studentId,
  defaultValues,
}: UpdateProfileFormProps) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button className="w-full md:w-auto">Update Profile Information</Button>
        )
      }
      title="Update profile"
      description="Update your student profile details."
    >
      <UpdateProfileFormBody
        studentId={studentId}
        defaultValues={defaultValues}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

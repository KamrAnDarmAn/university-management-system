import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FileText } from "lucide-react";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import { postNoticeSchema, type PostNoticeFormValues } from "./schemas";
import { FormInput, FormSection, FormSelect, FormTextarea } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useFaculty } from "./use-form-options";

const noticeTypeOptions = [
  { value: "GENERAL", label: "General" },
  { value: "EXAM", label: "Exam" },
  { value: "EVENT", label: "Event" },
  { value: "ACADEMIC", label: "Academic" },
];

const targetRoleOptions = [
  { value: "ALL", label: "Everyone" },
  { value: "STUDENT", label: "Students only" },
  { value: "FACULTY", label: "Faculty only" },
  { value: "ADMIN", label: "Admins only" },
];

const noticePriority = [
  { value: 'HIGH', label: 'High' },
  { value: 'MEDIUM', label: 'Meduim' },
  { value: 'LOW', label: 'Low' },
]

function PostNoticeFormBody({
  defaultPostedById,
  onSuccess,
}: {
  defaultPostedById?: string;
  onSuccess?: () => void;
}) {
  const { faculty, loading } = useFaculty();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<PostNoticeFormValues>({
    resolver: zodResolver(postNoticeSchema),
    defaultValues: {
      title: "",
      content: "",
      type: "ACADEMIC",
      postedById: defaultPostedById ?? "",
      targetRole: "STUDENT",
      priority: 'MEDIUM'

    },
  });

  const onSubmit = async (values: PostNoticeFormValues) => {
    setSubmitting(true);
    try {
      const res = await apiRequest("/notices", {
        method: "POST",
        body: JSON.stringify(values),
      });
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success("Notice posted");
      form.reset();
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection title="Notice">
        <FormInput control={form.control} name="title" label="Title" className="sm:col-span-2" />
        <FormSelect
          control={form.control}
          name="type"
          label="Type"
          options={noticeTypeOptions}
        />
        <FormSelect
          control={form.control}
          name="targetRole"
          label="Target audience"
          options={targetRoleOptions}
        />
        <FormSelect
          control={form.control}
          name="priority"
          label="Priority"
          options={noticePriority.map((p) => ({
            value: p.value,
            label: p.label,
          }))}

        />
        <FormSelect
          control={form.control}
          name="postedById"
          label="Posted by (faculty)"
          options={faculty.map((f) => ({
            value: f.id,
            label: f.fullName,
          }))}
          disabled={loading || !!defaultPostedById}
        />
        <FormTextarea
          control={form.control}
          name="content"
          label="Content"
          rows={5}
          className="sm:col-span-2"
        />
      </FormSection>
      <FormActions isSubmitting={submitting} submitLabel="Post notice" />
    </form>
  );
}

export function PostNoticeForm({
  trigger,
  defaultPostedById,
}: {
  trigger?: React.ReactNode;
  defaultPostedById?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger ?? (
          <Button variant="outline" className="w-full justify-start">
            <FileText className="h-4 w-4 mr-2" />
            Post Notice
          </Button>
        )
      }
      title="Post notice"
      description="Publish a notice linked to faculty and optional target role."
    >
      <PostNoticeFormBody
        defaultPostedById={defaultPostedById}
        onSuccess={() => setOpen(false)}
      />
    </FormDialog>
  );
}

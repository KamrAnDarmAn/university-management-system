import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { apiRequest, registerUser } from "../../lib/api";
import {
  addStudentSchema,
  type AddStudentFormValues,
} from "./schemas";
import { FormCheckbox, FormInput, FormSection, FormSelect } from "./form-field";
import { FormActions } from "./form-actions";
import { FormDialog } from "./form-dialog";
import { useCourses, useDepartments } from "./use-form-options";

const academicYearOptions = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Final Year",
].map((y) => ({ value: y, label: y }));

const feeTypeOptions = [
  { value: "SEMESTER_FEE", label: "Semester Fee" },
  { value: "EXAM_FEE", label: "Exam Fee" },
  { value: "LIBRARY_FEE", label: "Library Fee" },
  { value: "LAB_FEE", label: "Lab Fee" },
];

const defaultValues: AddStudentFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
  fullName: "",
  departmentId: "",
  currentSemester: "Spring 2026",
  academicYear: "1st Year",
  cgpa: 0,
  completedCredits: 0,
  dateOfBirth: "",
  phone: "",
  address: "",
  profilePicture: "",
  achievementTitle: "",
  achievementDate: "",
  achievementDescription: "",
  enrollInCourse: false,
  courseId: "",
  enrollmentSemester: "Spring 2026",
  createInitialFee: false,
  feeAmount: 1500,
  feeType: "SEMESTER_FEE",
  feeSemester: "Spring 2026",
};

function AddStudentFormBody({ onSuccess }: { onSuccess?: () => void }) {
  const { departments, loading: deptLoading } = useDepartments();
  const { courses, loading: courseLoading } = useCourses();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AddStudentFormValues>({
    resolver: zodResolver(addStudentSchema),
    defaultValues,
  });

  const enrollInCourse = form.watch("enrollInCourse");
  const createInitialFee = form.watch("createInitialFee");

  const onSubmit = async (values: AddStudentFormValues) => {
    setSubmitting(true);
    try {
      const recentAchievements =
        values.achievementTitle && values.achievementDate
          ? [
              {
                title: values.achievementTitle,
                date: values.achievementDate,
                description: values.achievementDescription ?? "",
              },
            ]
          : undefined;

      const profileData: Record<string, unknown> = {
        fullName: values.fullName,
        departmentId: values.departmentId,
        currentSemester: values.currentSemester,
        academicYear: values.academicYear,
        cgpa: values.cgpa,
        completedCredits: values.completedCredits,
        ...(values.phone && { phone: values.phone }),
        ...(values.address && { address: values.address }),
        ...(values.profilePicture && { profilePicture: values.profilePicture }),
        ...(values.dateOfBirth && { dateOfBirth: new Date(values.dateOfBirth) }),
        ...(recentAchievements && { recentAchievements }),
      };

      const reg = await registerUser({
        email: values.email,
        password: values.password,
        role: "STUDENT",
        profileData,
      });

      if (!reg.success) {
        toast.error(reg.error);
        return;
      }

      const studentRecord = reg.data?.student;
      const studentId = studentRecord?.id as string | undefined;

      if (studentId && values.enrollInCourse && values.courseId) {
        const enrollRes = await apiRequest("/enrollments", {
          method: "POST",
          body: JSON.stringify({
            studentId,
            courseId: values.courseId,
            semester: values.enrollmentSemester ?? values.currentSemester,
            status: "ACTIVE",
          }),
        });
        if (!enrollRes.success) {
          toast.warning(`Student created but enrollment failed: ${enrollRes.error}`);
        }
      }

      if (studentId && values.createInitialFee) {
        const feeRes = await apiRequest("/fee-payments", {
          method: "POST",
          body: JSON.stringify({
            studentId,
            semester: values.feeSemester ?? values.currentSemester,
            amount: values.feeAmount,
            type: values.feeType,
            status: "PENDING",
          }),
        });
        if (!feeRes.success) {
          toast.warning(`Student created but fee record failed: ${feeRes.error}`);
        }
      }

      toast.success("Student registered successfully");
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

  const courseOptions = courses.map((c) => ({
    value: c.id,
    label: `${c.code} — ${c.name} (${c.semester})`,
  }));

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormSection
        title="Account credentials"
        description="Creates linked User and Student records"
      >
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

      <FormSection title="Student profile">
        <FormInput control={form.control} name="fullName" label="Full name" />
        <FormSelect
          control={form.control}
          name="departmentId"
          label="Department"
          options={deptOptions}
          disabled={deptLoading}
        />
        <FormInput
          control={form.control}
          name="currentSemester"
          label="Current semester"
          placeholder="Spring 2026"
        />
        <FormSelect
          control={form.control}
          name="academicYear"
          label="Academic year"
          options={academicYearOptions}
        />
        <FormInput control={form.control} name="cgpa" label="CGPA" type="number" />
        <FormInput
          control={form.control}
          name="completedCredits"
          label="Completed credits"
          type="number"
        />
        <FormInput control={form.control} name="dateOfBirth" label="Date of birth" type="date" />
        <FormInput control={form.control} name="phone" label="Phone" />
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

      <FormSection
        title="Recent achievement (optional)"
        description="Stored as JSON on the student record"
      >
        <FormInput control={form.control} name="achievementTitle" label="Title" />
        <FormInput control={form.control} name="achievementDate" label="Date" type="date" />
        <FormInput
          control={form.control}
          name="achievementDescription"
          label="Description"
          className="sm:col-span-2"
        />
      </FormSection>

      <FormSection title="Initial enrollment (optional)">
        <FormCheckbox
          control={form.control}
          name="enrollInCourse"
          label="Enroll in a course now"
          className="sm:col-span-2"
        />
        {enrollInCourse && (
          <>
            <FormSelect
              control={form.control}
              name="courseId"
              label="Course"
              options={courseOptions}
              disabled={courseLoading}
            />
            <FormInput
              control={form.control}
              name="enrollmentSemester"
              label="Enrollment semester"
            />
          </>
        )}
      </FormSection>

      <FormSection title="Initial fee record (optional)">
        <FormCheckbox
          control={form.control}
          name="createInitialFee"
          label="Create pending fee payment"
          className="sm:col-span-2"
        />
        {createInitialFee && (
          <>
            <FormInput control={form.control} name="feeAmount" label="Amount" type="number" />
            <FormSelect
              control={form.control}
              name="feeType"
              label="Fee type"
              options={feeTypeOptions}
            />
            <FormInput control={form.control} name="feeSemester" label="Fee semester" />
          </>
        )}
      </FormSection>

      <FormActions isSubmitting={submitting} submitLabel="Add student" />
    </form>
  );
}

export function AddStudentForm({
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
          <Button className="bg-linear-to-r from-blue-600 to-green-600">
            Add Student
          </Button>
        )
      }
      title="Add new student"
      description="Register a student with account, profile, and optional enrollment and fee records."
    >
      <AddStudentFormBody onSuccess={() => { setOpen(false); onSubmitted?.(); }} />
    </FormDialog>
  );
}

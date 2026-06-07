import { useForm } from "react-hook-form";
import { FormInput, FormSelect } from "../forms/form-field";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api";
import { toast } from "sonner";

interface Student {
    id: string;
    feeRecord: any[];
    fullName: string
}

const feeTypeOptions = [
    { value: "SEMESTER_FEE", label: "Semester Fee" },
    { value: "EXAM_FEE", label: "Exam Fee" },
    { value: "LIBRARY_FEE", label: "Library Fee" },
    { value: "LAB_FEE", label: "Lab Fee" },
]


const payFeeSchama = z.object({
    type: z.enum(["SEMESTER_FEE", "EXAM_FEE", "LIBRARY_FEE", "LAB_FEE"]),
    amount: z.number(),
    feeSemester: z.string()
})

type PayFee = z.infer<typeof payFeeSchama>

export function PayFeeDialog({
    student,
    open,
    onOpenChange,
}: {
    student: Student | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const form = useForm<PayFee>({
        resolver: zodResolver(payFeeSchama),
        defaultValues: {
            type: 'SEMESTER_FEE',
            feeSemester: 'Spring 2026',
            amount: 1500
        },
    });
    if (!student) return null;

    const handleSubmit = async (values: z.infer<typeof payFeeSchama>) => {
        const payload = {
            amount: values.amount,
            type: values.type,
            semester: values.feeSemester,
            studentId: student.id,
            status: 'PAID'
        }

        const res = await apiRequest<PayFee>('/fee-payments', {
            method: 'POST', body: JSON.stringify(payload)
        })
        if (!res.success) {
            toast.error("Something went wrong please try again.")
            return
        }
        toast.success("Payment successfull")
        onOpenChange(false)


    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex flex-wrap items-center gap-2">
                        Pay Fee
                    </DialogTitle>
                    <DialogDescription>{student.fullName}</DialogDescription>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                    <FormInput control={form.control} name="amount" label="Amount" type="number" />
                    <FormSelect
                        control={form.control}
                        name="type"
                        label="Fee type"
                        options={feeTypeOptions}
                    />
                    <FormInput control={form.control} name="feeSemester" label="Fee semester" />
                    <Button type="submit" className='w-full'>Pay</Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

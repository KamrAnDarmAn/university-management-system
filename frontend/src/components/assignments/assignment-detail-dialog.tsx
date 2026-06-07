import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Calendar } from "lucide-react";

export function AssignmentDetailDialog({
    assignment,
    open,
    onOpenChange,
}: {
    assignment: {
        title: string;
        description: string;
        maxMarks: number;
        dueDate: Date

    } | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    if (!assignment) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex flex-wrap items-center gap-2">
                        {assignment.title}
                        <Badge variant="outline">{assignment.maxMarks}</Badge>
                    </DialogTitle>
                    <DialogDescription>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Due {new Date(assignment.dueDate).toLocaleString()}
                        </p>
                    </DialogDescription>
                </DialogHeader>
                <div className="text-sm leading-relaxed whitespace-pre-wrap">{assignment.description}</div>
            </DialogContent>
        </Dialog>
    );
}

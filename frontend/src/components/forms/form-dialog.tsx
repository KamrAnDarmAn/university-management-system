import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { cn } from "../../lib/utils";

type FormDialogProps = {
  trigger: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export function FormDialog({
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
  className,
}: FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger nativeButton={false}>{trigger}</DialogTrigger>
      <DialogContent
        className={cn(
          "sm:max-w-2xl max-h-[90vh] overflow-y-auto gap-0 p-0",
          className,
        )}
      >
        <DialogHeader className="px-4 pt-4 pb-2 border-b bg-linear-to-r from-green-600/10 to-blue-600/10">
          <DialogTitle className="text-lg font-bold">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="px-4 py-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}

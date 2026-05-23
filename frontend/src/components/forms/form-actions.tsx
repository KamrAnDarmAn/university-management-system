import { Button } from "../ui/button";
import { DialogFooter } from "../ui/dialog";
import { Loader2 } from "lucide-react";

export function FormActions({
  onCancel,
  isSubmitting,
  submitLabel = "Save",
  cancelLabel = "Cancel",
}: {
  onCancel?: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
}) {
  return (
    <DialogFooter className="mt-6 -mx-4 -mb-4 px-4 py-4 border-t bg-muted/40 sm:justify-end gap-2">
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          {cancelLabel}
        </Button>
      )}
      <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {submitLabel}
      </Button>
    </DialogFooter>
  );
}

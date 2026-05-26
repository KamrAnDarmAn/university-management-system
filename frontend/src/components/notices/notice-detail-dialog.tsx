import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Badge } from "../ui/badge";

export function NoticeDetailDialog({
  notice,
  open,
  onOpenChange,
}: {
  notice: {
    title: string;
    content: string;
    type: string;
    date: string;
    urgent?: boolean;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!notice) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2">
            {notice.title}
            {notice.urgent && <Badge variant="destructive">Urgent</Badge>}
            <Badge variant="outline">{notice.type}</Badge>
          </DialogTitle>
          <DialogDescription>{notice.date}</DialogDescription>
        </DialogHeader>
        <div className="text-sm leading-relaxed whitespace-pre-wrap">{notice.content}</div>
      </DialogContent>
    </Dialog>
  );
}

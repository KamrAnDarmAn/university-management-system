import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { apiRequest } from "../../lib/api";

export function NoticeDetailDialog({
  notice,
  open,
  onOpenChange,
  referesh,
}: {
  notice: {
    id: string;
    title: string;
    content: string;
    type: string;
    date: string;
    urgent?: boolean;
    userRole: "FACULTY" | 'ADMIN'
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  referesh?: () => void
}) {
  if (!notice) return null;
  const canManage = notice.userRole === "FACULTY" || notice.userRole === "ADMIN";

  const deleteNotice = async (id: string) => {
    try {
      const res = await apiRequest(
        `/notices/${id}`,
        {
          method: 'DELETE'
        }
      );

      if (!res.success) {
        toast.error(res.error)
        return;
      }

      toast.success("Notice deleted successfully.")
      onOpenChange(false)
      referesh!()
    } catch (err) {
      toast.error("Unexpected Error")
      console.log(err)
    }
  }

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
        {

          canManage && <Button variant='destructive' onClick={() => deleteNotice(notice.id)}>Delete Notice</Button>
        }
      </DialogContent>
    </Dialog>
  );
}

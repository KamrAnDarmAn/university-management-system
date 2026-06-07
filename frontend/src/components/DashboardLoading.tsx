import { Loader2 } from "lucide-react";

export function DashboardLoading({ label = "Loading dashboard..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-muted-foreground">
      <Loader2 className="h-8 w-8 animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function DashboardError({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-center px-4">
      <p className="text-destructive font-medium">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="text-sm underline text-muted-foreground hover:text-foreground"
        >
          Try again
        </button>
      )}
    </div>
  );
}

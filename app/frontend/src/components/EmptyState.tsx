import type { ReactNode } from "react";

export default function EmptyState({
  title = "Nothing here yet",
  description = "Once data is available it will appear here.",
  action,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="grid place-items-center py-16">
      <div className="text-center max-w-lg">
        <h2 className="text-lg font-semibold mb-1">{title}</h2>
        <p className="text-sm text-muted mb-4">{description}</p>
        {action}
      </div>
    </div>
  );
}

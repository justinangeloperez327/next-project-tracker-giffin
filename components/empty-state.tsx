import type { LucideIcon } from "lucide-react";
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  description: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center text-center px-6 py-12 ${className}`}>
      <span className="icon-chip h-11 w-11 rounded-xl mb-4" aria-hidden="true">
        <Icon size={20} strokeWidth={1.7} />
      </span>
      <h2>{title}</h2>
      <p className="muted mt-1.5 text-sm max-w-sm">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

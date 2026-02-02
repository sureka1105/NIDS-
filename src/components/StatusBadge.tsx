import { cn } from "@/lib/utils";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

export type ThreatLevel = "safe" | "suspicious" | "attack";

interface StatusBadgeProps {
  level: ThreatLevel;
  className?: string;
}

const config = {
  safe: {
    label: "Normal",
    icon: CheckCircle2,
    className: "bg-safe-bg text-safe border-safe/30",
  },
  suspicious: {
    label: "Suspicious",
    icon: AlertTriangle,
    className: "bg-warning-bg text-warning border-warning/30",
  },
  attack: {
    label: "Known Attack",
    icon: XCircle,
    className: "bg-danger-bg text-danger border-danger/30",
  },
};

export const StatusBadge = ({ level, className }: StatusBadgeProps) => {
  const { label, icon: Icon, className: levelClassName } = config[level];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium",
        levelClassName,
        className
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </div>
  );
};

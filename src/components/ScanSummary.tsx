import { CheckCircle2, AlertTriangle, XCircle, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScanResultData } from "./ScanResult";

interface ScanSummaryProps {
  results: ScanResultData[];
}

export const ScanSummary = ({ results }: ScanSummaryProps) => {
  const safeCount = results.filter((r) => r.threatLevel === "safe").length;
  const suspiciousCount = results.filter((r) => r.threatLevel === "suspicious").length;
  const attackCount = results.filter((r) => r.threatLevel === "attack").length;

  const overallStatus = attackCount > 0 ? "danger" : suspiciousCount > 0 ? "warning" : "safe";

  const statusConfig = {
    safe: {
      icon: CheckCircle2,
      title: "All Clear!",
      message: "No threats detected in your network traffic.",
      bgClass: "bg-safe-bg border-safe/30",
      iconClass: "text-safe",
    },
    warning: {
      icon: AlertTriangle,
      title: "Review Recommended",
      message: "Some unusual activity was detected. Review the details below.",
      bgClass: "bg-warning-bg border-warning/30",
      iconClass: "text-warning",
    },
    danger: {
      icon: XCircle,
      title: "Threats Detected!",
      message: "Known attack patterns were identified. Immediate review recommended.",
      bgClass: "bg-danger-bg border-danger/30",
      iconClass: "text-danger",
    },
  };

  const config = statusConfig[overallStatus];
  const Icon = config.icon;

  return (
    <Card className={`border ${config.bgClass} animate-fade-in-up`}>
      <CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className={`p-4 rounded-full ${config.bgClass}`}>
            <Icon className={`h-12 w-12 ${config.iconClass}`} />
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">{config.title}</h3>
            <p className="text-muted-foreground">{config.message}</p>
          </div>

          <div className="flex gap-4 mt-4 sm:mt-0">
            <div className="text-center">
              <div className="text-2xl font-bold text-safe">{safeCount}</div>
              <div className="text-xs text-muted-foreground">Normal</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">{suspiciousCount}</div>
              <div className="text-xs text-muted-foreground">Suspicious</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-danger">{attackCount}</div>
              <div className="text-xs text-muted-foreground">Attacks</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

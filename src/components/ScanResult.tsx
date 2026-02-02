import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, ThreatLevel } from "./StatusBadge";
import { Clock, Globe, Activity, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ScanResultData {
  id: string;
  sourceIP: string;
  destinationType: string;
  protocol: string;
  threatLevel: ThreatLevel;
  explanation: string;
  timestamp: string;
  bytesTransferred: number;
}

interface ScanResultProps {
  result: ScanResultData;
  index: number;
}

export const ScanResult = ({ result, index }: ScanResultProps) => {
  const borderColor = {
    safe: "border-l-safe",
    suspicious: "border-l-warning",
    attack: "border-l-danger",
  };

  return (
    <Card
      className={cn(
        "animate-slide-up border-l-4 transition-all hover:shadow-md",
        borderColor[result.threatLevel]
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium font-mono">
            {result.sourceIP}
          </CardTitle>
          <StatusBadge level={result.threatLevel} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span>{result.destinationType}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity className="h-4 w-4" />
            <span>{result.protocol}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{result.timestamp}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Info className="h-4 w-4" />
            <span>{(result.bytesTransferred / 1024).toFixed(1)} KB</span>
          </div>
        </div>
        
        <div className="rounded-lg bg-muted/50 p-3 text-sm">
          <p className="font-medium text-foreground mb-1">What this means:</p>
          <p className="text-muted-foreground">{result.explanation}</p>
        </div>
      </CardContent>
    </Card>
  );
};

import { useState } from "react";
import { Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ScanButtonProps {
  onScan: () => void;
  isScanning: boolean;
}

export const ScanButton = ({ onScan, isScanning }: ScanButtonProps) => {
  return (
    <div className="relative">
      {/* Pulse rings when scanning */}
      {isScanning && (
        <>
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring [animation-delay:0.5s]" />
        </>
      )}
      
      <Button
        onClick={onScan}
        disabled={isScanning}
        size="lg"
        className={cn(
          "relative h-32 w-32 rounded-full transition-all duration-300",
          "bg-primary hover:bg-primary/90 text-primary-foreground",
          "shadow-lg hover:shadow-xl",
          isScanning && "cyber-glow animate-pulse-glow"
        )}
      >
        <div className="flex flex-col items-center gap-2">
          {isScanning ? (
            <>
              <Loader2 className="h-10 w-10 animate-spin" />
              <span className="text-sm font-medium">Scanning...</span>
            </>
          ) : (
            <>
              <Shield className="h-10 w-10" />
              <span className="text-sm font-medium">Scan Network</span>
            </>
          )}
        </div>
      </Button>
    </div>
  );
};

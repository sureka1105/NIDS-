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
          <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring [animation-delay:0.5s]" />
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-ring [animation-delay:1s]" />
        </>
      )}
      
      <Button
        onClick={onScan}
        disabled={isScanning}
        size="lg"
        className={cn(
          "relative h-36 w-36 rounded-full transition-all duration-300",
          "cyber-gradient text-primary-foreground font-display",
          "shadow-lg hover:shadow-xl",
          isScanning && "neon-glow-cyan animate-pulse-glow"
        )}
      >
        <div className="flex flex-col items-center gap-2">
          {isScanning ? (
            <>
              <Loader2 className="h-10 w-10 animate-spin" />
              <span className="text-sm font-bold tracking-wider">SCANNING...</span>
            </>
          ) : (
            <>
              <Shield className="h-10 w-10" />
              <span className="text-sm font-bold tracking-wider">INITIATE SCAN</span>
            </>
          )}
        </div>
      </Button>
    </div>
  );
};

import { useState } from "react";
import { Shield, ChevronDown, BookOpen, Scan, LogOut, User } from "lucide-react";
import { ScanButton } from "@/components/ScanButton";
import { ScanResult, ScanResultData } from "@/components/ScanResult";
import { ScanSummary } from "@/components/ScanSummary";
import { EducationalSection } from "@/components/EducationalSection";
import { simulateScan } from "@/lib/scanSimulation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Index = () => {
  const { user, signOut } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [results, setResults] = useState<ScanResultData[]>([]);
  const [hasScanned, setHasScanned] = useState(false);

  const handleScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    setResults([]);

    const scanResults = await simulateScan((progress) => {
      setScanProgress(progress);
    });

    setResults(scanResults);
    setIsScanning(false);
    setHasScanned(true);
  };

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg cyber-gradient neon-glow-cyan">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold neon-text-cyan">Network Guardian</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Intrusion Detection</p>
              </div>
            </div>
            
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="neon-border gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline font-mono text-sm">
                    {user?.email?.split("@")[0]}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card border-border">
                <DropdownMenuItem className="text-muted-foreground text-xs font-mono">
                  {user?.email}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={signOut} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="scan" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-muted/50 neon-border">
            <TabsTrigger value="scan" className="flex items-center gap-2 font-semibold data-[state=active]:bg-primary/20">
              <Scan className="h-4 w-4" />
              Scan Network
            </TabsTrigger>
            <TabsTrigger value="learn" className="flex items-center gap-2 font-semibold data-[state=active]:bg-primary/20">
              <BookOpen className="h-4 w-4" />
              Learn More
            </TabsTrigger>
          </TabsList>

          {/* Scan Tab */}
          <TabsContent value="scan" className="space-y-8">
            {/* Hero Section */}
            <section className="text-center py-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 neon-text-cyan">
                Protect Your Network with AI
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Our machine learning system analyzes network traffic in real-time, 
                identifying potential threats before they cause harm.
              </p>

              <div className="flex flex-col items-center gap-6">
                <ScanButton onScan={handleScan} isScanning={isScanning} />
                
                {isScanning && (
                  <div className="w-full max-w-md space-y-2 animate-fade-in-up">
                    <Progress value={scanProgress} className="h-2 neon-glow-cyan" />
                    <p className="text-sm text-muted-foreground font-mono">
                      ANALYZING NETWORK TRAFFIC... {Math.round(scanProgress)}%
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Results Section */}
            {hasScanned && !isScanning && results.length > 0 && (
              <section className="space-y-6">
                <ScanSummary results={results} />

                <div className="space-y-4">
                  <h3 className="text-xl font-display font-bold flex items-center gap-2 neon-text-cyan">
                    Detailed Results
                    <span className="text-sm font-normal text-muted-foreground font-sans">
                      ({results.length} connections analyzed)
                    </span>
                  </h3>
                  
                  {results.map((result, index) => (
                    <ScanResult key={result.id} result={result} index={index} />
                  ))}
                </div>

                <div className="text-center pt-4">
                  <Button onClick={handleScan} variant="outline" size="lg" className="neon-border font-semibold">
                    Run Another Scan
                  </Button>
                </div>
              </section>
            )}

            {/* Initial State - Show preview of what the system detects */}
            {!hasScanned && !isScanning && (
              <section className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
                </div>
                <p className="text-muted-foreground mb-8">
                  Click the button above to simulate a network scan
                </p>

                <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
                  <div className="p-6 rounded-xl neon-border bg-card/50 text-center hover:neon-glow-cyan transition-all duration-300">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-safe-bg flex items-center justify-center">
                      <span className="text-2xl text-safe">✓</span>
                    </div>
                    <h4 className="font-display font-semibold text-safe">Normal Traffic</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Safe, everyday network activity
                    </p>
                  </div>

                  <div className="p-6 rounded-xl neon-border bg-card/50 text-center hover:neon-glow-magenta transition-all duration-300">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-warning-bg flex items-center justify-center">
                      <span className="text-2xl text-warning">⚠</span>
                    </div>
                    <h4 className="font-display font-semibold text-warning">Suspicious Activity</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Unusual patterns worth reviewing
                    </p>
                  </div>

                  <div className="p-6 rounded-xl neon-border bg-card/50 text-center hover:neon-glow-purple transition-all duration-300">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-danger-bg flex items-center justify-center">
                      <span className="text-2xl text-danger">✕</span>
                    </div>
                    <h4 className="font-display font-semibold text-danger">Known Attacks</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Identified malicious behavior
                    </p>
                  </div>
                </div>
              </section>
            )}
          </TabsContent>

          {/* Learn Tab */}
          <TabsContent value="learn">
            <EducationalSection />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p className="font-mono text-xs">
            <span className="text-primary">[ EDUCATIONAL DEMO ]</span> • ML-BASED NETWORK INTRUSION DETECTION • ACADEMIC PURPOSES ONLY
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

import { useState } from "react";
import { Shield, ChevronDown, BookOpen, Scan } from "lucide-react";
import { ScanButton } from "@/components/ScanButton";
import { ScanResult, ScanResultData } from "@/components/ScanResult";
import { ScanSummary } from "@/components/ScanSummary";
import { EducationalSection } from "@/components/EducationalSection";
import { simulateScan } from "@/lib/scanSimulation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg cyber-gradient">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Network Guardian</h1>
              <p className="text-sm text-muted-foreground">AI-Powered Intrusion Detection System</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="scan" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="scan" className="flex items-center gap-2">
              <Scan className="h-4 w-4" />
              Scan Network
            </TabsTrigger>
            <TabsTrigger value="learn" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Learn More
            </TabsTrigger>
          </TabsList>

          {/* Scan Tab */}
          <TabsContent value="scan" className="space-y-8">
            {/* Hero Section */}
            <section className="text-center py-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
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
                    <Progress value={scanProgress} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      Analyzing network traffic... {Math.round(scanProgress)}%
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
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    Detailed Results
                    <span className="text-sm font-normal text-muted-foreground">
                      ({results.length} connections analyzed)
                    </span>
                  </h3>
                  
                  {results.map((result, index) => (
                    <ScanResult key={result.id} result={result} index={index} />
                  ))}
                </div>

                <div className="text-center pt-4">
                  <Button onClick={handleScan} variant="outline" size="lg">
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
                  <div className="p-6 rounded-xl border bg-card text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-safe-bg flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <h4 className="font-semibold text-safe">Normal Traffic</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Safe, everyday network activity
                    </p>
                  </div>

                  <div className="p-6 rounded-xl border bg-card text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-warning-bg flex items-center justify-center">
                      <span className="text-2xl">⚠</span>
                    </div>
                    <h4 className="font-semibold text-warning">Suspicious Activity</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Unusual patterns worth reviewing
                    </p>
                  </div>

                  <div className="p-6 rounded-xl border bg-card text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-danger-bg flex items-center justify-center">
                      <span className="text-2xl">✕</span>
                    </div>
                    <h4 className="font-semibold text-danger">Known Attacks</h4>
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
      <footer className="border-t bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            <strong>Educational Demo:</strong> This is a simulated demonstration of 
            machine learning-based network intrusion detection for academic purposes.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

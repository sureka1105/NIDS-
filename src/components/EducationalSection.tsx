import { InfoCard } from "./InfoCard";
import { 
  Database, 
  Brain, 
  BarChart3, 
  AlertCircle,
  Cpu,
  FileCode,
  HardDrive,
  Lock
} from "lucide-react";

export const EducationalSection = () => {
  return (
    <div className="space-y-8">
      {/* System Architecture */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Cpu className="h-6 w-6 text-primary" />
          How the System Works
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <InfoCard
            title="Data Collection"
            icon={<Database className="h-5 w-5" />}
          >
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Network traffic is captured in real-time</li>
              <li>• Each connection is logged with details like IP addresses and data size</li>
              <li>• Information is stored securely for analysis</li>
            </ul>
          </InfoCard>

          <InfoCard
            title="Smart Analysis"
            icon={<Brain className="h-5 w-5" />}
          >
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Random Forest algorithm examines traffic patterns</li>
              <li>• Compares activity against known attack signatures</li>
              <li>• Learns from thousands of examples to improve accuracy</li>
            </ul>
          </InfoCard>

          <InfoCard
            title="Result Classification"
            icon={<BarChart3 className="h-5 w-5" />}
          >
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <span className="text-safe font-medium">Normal:</span> Regular, safe traffic</li>
              <li>• <span className="text-warning font-medium">Suspicious:</span> Unusual patterns detected</li>
              <li>• <span className="text-danger font-medium">Known Attack:</span> Matches attack patterns</li>
            </ul>
          </InfoCard>
        </div>
      </section>

      {/* Data Preprocessing */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FileCode className="h-6 w-6 text-primary" />
          Data Preparation Steps
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard title="Cleaning & Preparation">
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li><strong>Remove duplicates:</strong> Eliminate repeated entries</li>
              <li><strong>Handle missing data:</strong> Fill gaps with average values or remove incomplete records</li>
              <li><strong>Select key features:</strong> Focus on important data like connection duration and byte counts</li>
              <li><strong>Normalize values:</strong> Scale numbers to comparable ranges</li>
            </ol>
          </InfoCard>

          <InfoCard title="Label Encoding">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Convert text labels into numbers the computer can understand:</p>
              <div className="rounded-lg bg-muted p-3 font-mono text-xs mt-2">
                <p>"Normal" → 0</p>
                <p>"DOS Attack" → 1</p>
                <p>"Probe" → 2</p>
                <p>"Remote Access" → 3</p>
              </div>
            </div>
          </InfoCard>
        </div>
      </section>

      {/* Evaluation Metrics */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          How We Measure Success
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <InfoCard title="Accuracy" description="Overall correctness">
            <p className="text-sm text-muted-foreground">
              How often the system makes the right call overall. Like getting 9 out of 10 questions right on a test.
            </p>
          </InfoCard>

          <InfoCard title="Precision" description="Avoiding false alarms">
            <p className="text-sm text-muted-foreground">
              When we say "attack detected," how often are we correct? High precision means fewer false alarms.
            </p>
          </InfoCard>

          <InfoCard title="Recall" description="Catching all threats">
            <p className="text-sm text-muted-foreground">
              Of all actual attacks, how many did we catch? High recall means we rarely miss real threats.
            </p>
          </InfoCard>

          <InfoCard title="F1-Score" description="The balance">
            <p className="text-sm text-muted-foreground">
              Combines precision and recall into one number. A high F1-score means good balance between catching threats and avoiding false alarms.
            </p>
          </InfoCard>
        </div>
      </section>

      {/* Real-World Challenges */}
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <AlertCircle className="h-6 w-6 text-primary" />
          Real-World Challenges
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Large Datasets" icon={<HardDrive className="h-5 w-5" />}>
            <p className="text-sm text-muted-foreground">
              Network data can be massive—millions of records per day. We use techniques like sampling and batch processing to handle this efficiently without running out of memory.
            </p>
          </InfoCard>

          <InfoCard title="File Permissions" icon={<Lock className="h-5 w-5" />}>
            <p className="text-sm text-muted-foreground">
              Accessing network data requires special permissions. In production, the system runs with elevated privileges but stores results in user-accessible locations.
            </p>
          </InfoCard>

          <InfoCard title="System Resources" icon={<Cpu className="h-5 w-5" />}>
            <p className="text-sm text-muted-foreground">
              Real-time analysis needs fast processing. We optimize by pre-computing statistics and using efficient data structures to keep response times low.
            </p>
          </InfoCard>
        </div>
      </section>
    </div>
  );
};

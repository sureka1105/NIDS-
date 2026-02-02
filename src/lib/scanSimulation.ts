import { ScanResultData } from "@/components/ScanResult";
import { ThreatLevel } from "@/components/StatusBadge";

const sampleIPs = [
  "192.168.1.105",
  "10.0.0.42",
  "172.16.0.88",
  "192.168.0.33",
  "10.10.5.201",
  "192.168.2.15",
  "172.31.0.99",
  "10.0.1.128",
];

const destinationTypes = [
  "Web Server",
  "Database",
  "Email Server",
  "File Server",
  "API Gateway",
  "DNS Server",
];

const protocols = ["TCP", "UDP", "HTTP", "HTTPS", "SSH", "FTP"];

const explanations: Record<ThreatLevel, string[]> = {
  safe: [
    "This is regular web browsing activity. The connection follows normal patterns for loading website content.",
    "Standard email checking behavior detected. The data transfer size and timing are consistent with typical email use.",
    "Normal file download activity. The connection was brief and transferred an expected amount of data.",
    "Routine database query from an authorized application. Connection patterns match expected behavior.",
  ],
  suspicious: [
    "Unusual amount of data being sent from your computer. While not necessarily harmful, this could indicate data being uploaded without your knowledge.",
    "Multiple rapid connection attempts detected. This pattern sometimes appears when software is checking for updates, but could also indicate scanning activity.",
    "Connection to an unfamiliar server location. The destination hasn't been seen before in your network history.",
    "Unusual timing pattern detected. Connections at unexpected hours may indicate automated or unauthorized activity.",
  ],
  attack: [
    "Port scanning detected! Someone appears to be checking which services are running on your network, often the first step in a cyber attack.",
    "Denial of Service (DoS) pattern identified. Many rapid requests designed to overwhelm your system were blocked.",
    "Brute force login attempt detected. Multiple failed password attempts from this source have been blocked.",
    "Known malware communication pattern identified. This traffic matches signatures of known malicious software trying to contact its control server.",
  ],
};

const getRandomElement = <T,>(array: T[]): T =>
  array[Math.floor(Math.random() * array.length)];

const generateThreatLevel = (): ThreatLevel => {
  const random = Math.random();
  if (random < 0.6) return "safe";
  if (random < 0.85) return "suspicious";
  return "attack";
};

const generateTimestamp = (): string => {
  const now = new Date();
  const minutesAgo = Math.floor(Math.random() * 60);
  now.setMinutes(now.getMinutes() - minutesAgo);
  return now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const generateScanResults = (count: number = 5): ScanResultData[] => {
  const results: ScanResultData[] = [];

  for (let i = 0; i < count; i++) {
    const threatLevel = generateThreatLevel();
    results.push({
      id: `scan-${Date.now()}-${i}`,
      sourceIP: getRandomElement(sampleIPs),
      destinationType: getRandomElement(destinationTypes),
      protocol: getRandomElement(protocols),
      threatLevel,
      explanation: getRandomElement(explanations[threatLevel]),
      timestamp: generateTimestamp(),
      bytesTransferred: Math.floor(Math.random() * 50000) + 500,
    });
  }

  // Sort by threat level (attacks first, then suspicious, then safe)
  const order: Record<ThreatLevel, number> = { attack: 0, suspicious: 1, safe: 2 };
  return results.sort((a, b) => order[a.threatLevel] - order[b.threatLevel]);
};

export const simulateScan = (onProgress?: (progress: number) => void): Promise<ScanResultData[]> => {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          resolve(generateScanResults(Math.floor(Math.random() * 4) + 4));
        }, 200);
      }
      onProgress?.(Math.min(progress, 100));
    }, 200);
  });
};

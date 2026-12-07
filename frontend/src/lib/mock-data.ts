import { Agent, Vulnerability, Mission, MissionEvent } from "@/types";

export const mockRedAgents: Agent[] = [
  { id: "r1", name: "Recon Agent", team: "red", role: "recon", status: "scanning", progress: 94, currentTask: "Scanning...", findings: 15, confidence: 92, icon: "🔍" },
  { id: "r2", name: "SQLi Agent", team: "red", role: "sqli", status: "attacking", progress: 87, currentTask: "Testing...", findings: 3, confidence: 88, icon: "💉" },
  { id: "r3", name: "XSS Agent", team: "red", role: "xss", status: "attacking", progress: 73, currentTask: "Injecting...", findings: 2, confidence: 85, icon: "⚡" },
  { id: "r4", name: "Injection Agent", team: "red", role: "injection", status: "analyzing", progress: 61, currentTask: "Analyzing...", findings: 1, confidence: 79, icon: "🧪" },
  { id: "r5", name: "Auth Agent", team: "red", role: "auth", status: "scanning", progress: 45, currentTask: "Testing...", findings: 1, confidence: 82, icon: "🔐" },
  { id: "r6", name: "API Agent", team: "red", role: "api", status: "scanning", progress: 38, currentTask: "Probing...", findings: 0, confidence: 75, icon: "🔗" },
];

export const mockBlueAgents: Agent[] = [
  { id: "b1", name: "Telemetry Agent", team: "blue", role: "telemetry", status: "scanning", progress: 100, currentTask: "Monitoring...", findings: 0, confidence: 95, icon: "📡" },
  { id: "b2", name: "IDS Agent", team: "blue", role: "ids", status: "defending", progress: 100, currentTask: "Detecting...", findings: 4, confidence: 91, icon: "🚨" },
  { id: "b3", name: "Threat Analyst", team: "blue", role: "analyst", status: "analyzing", progress: 78, currentTask: "Investigating...", findings: 3, confidence: 88, icon: "🔬" },
  { id: "b4", name: "Containment Agent", team: "blue", role: "containment", status: "defending", progress: 65, currentTask: "Active...", findings: 2, confidence: 86, icon: "🛑" },
  { id: "b5", name: "Virtual Patch Agent", team: "blue", role: "patcher", status: "idle", progress: 0, currentTask: "Standby", findings: 0, confidence: 90, icon: "🩹" },
  { id: "b6", name: "Verification Agent", team: "blue", role: "verifier", status: "idle", progress: 0, currentTask: "Standby", findings: 0, confidence: 93, icon: "✅" },
];

export const mockMission: Mission = {
  id: "MX-2025-047",
  name: "E-Commerce App Security Audit",
  target: "https://demo.moonix.ai",
  targetType: "website",
  status: "in_progress",
  startedAt: "2025-11-21T21:00:00Z",
  elapsedTime: "00:12:48",
  securityRisk: 24,
  defencePerformance: 96,
  redAgentsActive: 6,
  redAgentsTotal: 6,
  blueAgentsActive: 6,
  blueAgentsTotal: 6,
  totalFindings: 47,
};

export const mockVulnerabilities: Vulnerability[] = [
  { id: "v1", title: "SQL Injection in /api/login", severity: "critical", cvss: 9.8, category: "Injection", description: "Authentication bypass via unsanitized email parameter", agentName: "SQLi Agent", discoveredAt: "2m ago", status: "open", evidence: "POST /api/login" },
  { id: "v2", title: "Stored XSS in /comments", severity: "high", cvss: 7.5, category: "XSS", description: "Script injection in comment body field", agentName: "XSS Agent", discoveredAt: "5m ago", status: "open" },
  { id: "v3", title: "Missing CSRF Token", severity: "medium", cvss: 5.3, category: "CSRF", description: "Form submissions lack CSRF protection", agentName: "Auth Agent", discoveredAt: "8m ago", status: "patched" },
  { id: "v4", title: "Information Disclosure", severity: "low", cvss: 3.1, category: "Misconfiguration", description: "Server version exposed in response headers", agentName: "Recon Agent", discoveredAt: "10m ago", status: "open" },
];

export const mockEvents: MissionEvent[] = [
  { id: "e1", timestamp: "12:47:18", team: "blue", teamLabel: "Blue Team", message: "SQL injection attempt detected and blocked", type: "defence" },
  { id: "e2", timestamp: "12:47:15", team: "red", teamLabel: "Red Team", message: "Testing input parameters: search_query", type: "attack" },
  { id: "e3", timestamp: "12:47:12", team: "system", teamLabel: "System", message: "New vulnerability identified (SQL Injection)", type: "finding" },
  { id: "e4", timestamp: "12:46:50", team: "blue", teamLabel: "Blue Team", message: "WAF rule applied successfully", type: "patch" },
  { id: "e5", timestamp: "12:46:32", team: "red", teamLabel: "Red Team", message: "Discovered 3 new API endpoints", type: "attack" },
  { id: "e6", timestamp: "12:46:10", team: "blue", teamLabel: "Blue Team", message: "Anomalous traffic pattern detected on /api/users", type: "defence" },
];

export const vulnSummary = { critical: 12, high: 8, medium: 6, low: 4 };

export const securityPosture = { score: 92, riskLevel: "Low" as const, coverage: 98, threatsBlocked: 2400 };

export const timelineEvents = [
  { time: "00:12:32", label: "Threat Detected", type: "red" as const },
  { time: "00:11:50", label: "Containment Activated", type: "blue" as const },
  { time: "00:10:22", label: "Patch Proposed", type: "blue" as const },
  { time: "00:08:17", label: "Verification Started", type: "green" as const },
];

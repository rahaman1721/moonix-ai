export type Team = "red" | "blue";
export type AgentStatus = "idle" | "scanning" | "attacking" | "defending" | "analyzing" | "completed" | "error";
export type Severity = "critical" | "high" | "medium" | "low" | "info";
export type MissionStatus = "pending" | "in_progress" | "completed" | "failed" | "paused";
export type TargetType = "website" | "api" | "mobile" | "desktop" | "github" | "demo";

export interface Agent {
  id: string;
  name: string;
  team: Team;
  role: string;
  status: AgentStatus;
  progress: number;
  currentTask: string;
  findings: number;
  confidence: number;
  icon: string;
}

export interface Vulnerability {
  id: string;
  title: string;
  severity: Severity;
  cvss: number;
  category: string;
  description: string;
  agentName: string;
  discoveredAt: string;
  status: "open" | "patched" | "verified" | "false_positive";
  evidence?: string;
}

export interface Mission {
  id: string;
  name: string;
  target: string;
  targetType: TargetType;
  status: MissionStatus;
  startedAt: string;
  elapsedTime: string;
  securityRisk: number;
  defencePerformance: number;
  redAgentsActive: number;
  redAgentsTotal: number;
  blueAgentsActive: number;
  blueAgentsTotal: number;
  totalFindings: number;
}

export interface MissionEvent {
  id: string;
  timestamp: string;
  team: Team | "system";
  teamLabel: string;
  message: string;
  type: "attack" | "defence" | "system" | "finding" | "patch";
}

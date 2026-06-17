export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type FactKey = 
  | 'failedLogins'
  | 'distinctIPs'
  | 'portScans'
  | 'c2Connections'
  | 'trafficSpike'
  | 'processAnomaly'
  | 'highCPU';

export type Operator = '>=' | '<=' | '==' | '!=' | '>' | '<';

export interface Condition {
  id: string;
  fact: FactKey;
  operator: Operator;
  value: number | boolean;
}

export interface Rule {
  id: string;
  name: string;
  description: string;
  severity: SeverityLevel;
  conditions: Condition[];
  response: string;
  recommendations: string[];
  enabled: boolean;
}

export interface TelemetryData {
  failedLogins: number;
  distinctIPs: number;
  portScans: number;
  c2Connections: number;
  trafficSpike: number;
  processAnomaly: boolean;
  highCPU: boolean;
}

export interface ConditionResult {
  condition: Condition;
  passed: boolean;
  actualValue: number | boolean;
}

export interface InferenceResult {
  rule: Rule;
  matched: boolean;
  confidence: number;
  conditionResults: ConditionResult[];
  timestamp: Date;
}

export interface ThreatSummary {
  totalThreats: number;
  highestSeverity: SeverityLevel | null;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
}

import type { Rule, TelemetryData, InferenceResult, ConditionResult, Condition, ThreatSummary, SeverityLevel } from '@/types/threat';

export function evaluateCondition(
  condition: Condition,
  telemetry: TelemetryData
): ConditionResult {
  const actualValue = telemetry[condition.fact];
  let passed = false;

  switch (condition.operator) {
    case '>=':
      passed = Number(actualValue) >= Number(condition.value);
      break;
    case '<=':
      passed = Number(actualValue) <= Number(condition.value);
      break;
    case '>':
      passed = Number(actualValue) > Number(condition.value);
      break;
    case '<':
      passed = Number(actualValue) < Number(condition.value);
      break;
    case '==':
      passed = actualValue === condition.value;
      break;
    case '!=':
      passed = actualValue !== condition.value;
      break;
  }

  return {
    condition,
    passed,
    actualValue
  };
}

export function evaluateRule(rule: Rule, telemetry: TelemetryData): InferenceResult {
  if (!rule.enabled) {
    return {
      rule,
      matched: false,
      confidence: 0,
      conditionResults: [],
      timestamp: new Date()
    };
  }

  const conditionResults = rule.conditions.map(condition =>
    evaluateCondition(condition, telemetry)
  );

  const passedConditions = conditionResults.filter(r => r.passed).length;
  const totalConditions = conditionResults.length;
  const matched = totalConditions > 0 && passedConditions === totalConditions;
  const confidence = totalConditions > 0 ? (passedConditions / totalConditions) * 100 : 0;

  return {
    rule,
    matched,
    confidence: Math.round(confidence),
    conditionResults,
    timestamp: new Date()
  };
}

export function runInference(rules: Rule[], telemetry: TelemetryData): InferenceResult[] {
  return rules.map(rule => evaluateRule(rule, telemetry));
}

export function calculateThreatSummary(results: InferenceResult[]): ThreatSummary {
  const matchedResults = results.filter(r => r.matched);
  
  const severityCounts = {
    Critical: 0,
    High: 0,
    Medium: 0,
    Low: 0
  };

  matchedResults.forEach(result => {
    severityCounts[result.rule.severity]++;
  });

  const severityOrder: SeverityLevel[] = ['Critical', 'High', 'Medium', 'Low'];
  const highestSeverity = severityOrder.find(level => severityCounts[level] > 0) || null;

  return {
    totalThreats: matchedResults.length,
    highestSeverity,
    criticalCount: severityCounts.Critical,
    highCount: severityCounts.High,
    mediumCount: severityCounts.Medium,
    lowCount: severityCounts.Low
  };
}

export function getDefaultRules(): Rule[] {
  return [
    {
      id: 'rule-1',
      name: 'Brute Force Attack Detection',
      description: 'Detects potential brute force attacks based on failed login attempts',
      severity: 'High',
      conditions: [
        {
          id: 'cond-1-1',
          fact: 'failedLogins',
          operator: '>=',
          value: 10
        }
      ],
      response: 'Potential brute force attack detected',
      recommendations: [
        'Implement account lockout policies',
        'Enable multi-factor authentication',
        'Review authentication logs',
        'Consider IP-based rate limiting'
      ],
      enabled: true
    },
    {
      id: 'rule-2',
      name: 'Distributed Attack Pattern',
      description: 'Identifies attacks originating from multiple IP addresses',
      severity: 'Critical',
      conditions: [
        {
          id: 'cond-2-1',
          fact: 'distinctIPs',
          operator: '>=',
          value: 50
        },
        {
          id: 'cond-2-2',
          fact: 'failedLogins',
          operator: '>=',
          value: 5
        }
      ],
      response: 'Distributed attack pattern detected',
      recommendations: [
        'Activate DDoS protection',
        'Block suspicious IP ranges',
        'Contact ISP or security team',
        'Enable geo-blocking if applicable'
      ],
      enabled: true
    },
    {
      id: 'rule-3',
      name: 'Port Scanning Activity',
      description: 'Detects reconnaissance activities through port scanning',
      severity: 'Medium',
      conditions: [
        {
          id: 'cond-3-1',
          fact: 'portScans',
          operator: '>=',
          value: 20
        }
      ],
      response: 'Port scanning activity detected',
      recommendations: [
        'Review firewall rules',
        'Enable intrusion detection system',
        'Log and monitor scanning sources',
        'Consider implementing port knocking'
      ],
      enabled: true
    },
    {
      id: 'rule-4',
      name: 'Command & Control Communication',
      description: 'Identifies potential C2 server communications',
      severity: 'Critical',
      conditions: [
        {
          id: 'cond-4-1',
          fact: 'c2Connections',
          operator: '>',
          value: 0
        }
      ],
      response: 'Command and Control communication detected',
      recommendations: [
        'Isolate affected systems immediately',
        'Perform full malware scan',
        'Review network traffic logs',
        'Initiate incident response protocol',
        'Check for data exfiltration'
      ],
      enabled: true
    },
    {
      id: 'rule-5',
      name: 'Abnormal Traffic Spike',
      description: 'Detects unusual increases in network traffic',
      severity: 'Medium',
      conditions: [
        {
          id: 'cond-5-1',
          fact: 'trafficSpike',
          operator: '>=',
          value: 200
        }
      ],
      response: 'Abnormal traffic spike detected',
      recommendations: [
        'Analyze traffic patterns',
        'Check for DDoS indicators',
        'Review bandwidth usage',
        'Verify legitimate traffic sources'
      ],
      enabled: true
    },
    {
      id: 'rule-6',
      name: 'System Anomaly Detection',
      description: 'Identifies suspicious process and resource anomalies',
      severity: 'High',
      conditions: [
        {
          id: 'cond-6-1',
          fact: 'processAnomaly',
          operator: '==',
          value: true
        },
        {
          id: 'cond-6-2',
          fact: 'highCPU',
          operator: '==',
          value: true
        }
      ],
      response: 'System anomaly detected',
      recommendations: [
        'Investigate running processes',
        'Check for cryptomining malware',
        'Review system resource usage',
        'Scan for rootkits and backdoors'
      ],
      enabled: true
    },
    {
      id: 'rule-7',
      name: 'Low-Level Threat Indicator',
      description: 'Detects minor security concerns requiring attention',
      severity: 'Low',
      conditions: [
        {
          id: 'cond-7-1',
          fact: 'failedLogins',
          operator: '>=',
          value: 3
        },
        {
          id: 'cond-7-2',
          fact: 'failedLogins',
          operator: '<',
          value: 10
        }
      ],
      response: 'Low-level security concern detected',
      recommendations: [
        'Monitor authentication attempts',
        'Review user access patterns',
        'Consider password policy updates'
      ],
      enabled: true
    }
  ];
}

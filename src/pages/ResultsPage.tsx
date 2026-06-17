import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ResultCard } from '@/components/threat/ResultCard';
import { SeverityBadge } from '@/components/threat/SeverityBadge';
import { useRules } from '@/hooks/use-rules';
import { runInference, calculateThreatSummary } from '@/lib/inference-engine';
import type { TelemetryData, InferenceResult, ThreatSummary } from '@/types/threat';
import { ArrowLeft, AlertTriangle, Shield, TrendingUp } from 'lucide-react';

const STORAGE_KEY = 'cyber-threat-analyzer-telemetry';

export default function ResultsPage() {
  const { rules } = useRules();
  const [results, setResults] = useState<InferenceResult[]>([]);
  const [summary, setSummary] = useState<ThreatSummary | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data: TelemetryData = JSON.parse(stored);
        setTelemetry(data);
        const inferenceResults = runInference(rules, data);
        setResults(inferenceResults);
        setSummary(calculateThreatSummary(inferenceResults));
      } catch {
        setTelemetry(null);
      }
    }
  }, [rules]);

  if (!telemetry) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12 space-y-4">
            <Shield className="w-16 h-16 mx-auto text-muted-foreground" />
            <h2 className="text-2xl font-bold">No Telemetry Data</h2>
            <p className="text-muted-foreground">
              Please input telemetry data first to run the inference engine.
            </p>
            <Link to="/telemetry">
              <Button>Go to Telemetry Input</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const matchedResults = results.filter(r => r.matched);
  const unmatchedResults = results.filter(r => !r.matched);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-3xl font-bold">Threat Analysis Results</h1>
            </div>
            <p className="text-muted-foreground">
              Inference results based on current telemetry data
            </p>
          </div>
          <Link to="/telemetry">
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Update Telemetry
            </Button>
          </Link>
        </div>

        {summary && (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
            <Card className={summary.totalThreats > 0 ? 'border-destructive' : 'border-severity-low'}>
              <CardHeader className="pb-3">
                <CardDescription>Total Threats Detected</CardDescription>
                <CardTitle className="text-3xl">
                  {summary.totalThreats}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {summary.totalThreats > 0 ? (
                  <div className="flex items-center gap-2 text-destructive">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">Action Required</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-severity-low">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-medium">All Clear</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Highest Severity</CardDescription>
                <CardTitle className="text-2xl">
                  {summary.highestSeverity ? (
                    <SeverityBadge severity={summary.highestSeverity} showIcon={false} />
                  ) : (
                    <span className="text-muted-foreground">None</span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {summary.highestSeverity
                    ? 'Immediate attention recommended'
                    : 'No threats detected'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Severity Breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Critical:</span>
                  <Badge variant="outline" className="bg-severity-critical text-white">
                    {summary.criticalCount}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">High:</span>
                  <Badge variant="outline" className="bg-severity-high text-white">
                    {summary.highCount}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Lower Priority</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Medium:</span>
                  <Badge variant="outline" className="bg-severity-medium text-white">
                    {summary.mediumCount}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Low:</span>
                  <Badge variant="outline" className="bg-severity-low text-white">
                    {summary.lowCount}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {summary && summary.totalThreats > 0 && (
          <Card className="bg-destructive/10 border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Quick Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {summary.criticalCount > 0 && (
                  <li>
                    <strong>Critical threats detected:</strong> Initiate incident response protocol immediately
                  </li>
                )}
                {summary.highCount > 0 && (
                  <li>
                    <strong>High severity threats:</strong> Review and address within the next hour
                  </li>
                )}
                {summary.mediumCount > 0 && (
                  <li>
                    <strong>Medium threats:</strong> Schedule investigation and remediation
                  </li>
                )}
                <li>Review detailed recommendations for each matched rule below</li>
                <li>Document all findings and actions taken</li>
              </ul>
            </CardContent>
          </Card>
        )}

        {matchedResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              Matched Threats ({matchedResults.length})
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {matchedResults.map(result => (
                <ResultCard key={result.rule.id} result={result} />
              ))}
            </div>
          </div>
        )}

        {unmatchedResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Shield className="w-6 h-6 text-muted-foreground" />
              Rules Not Matched ({unmatchedResults.length})
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {unmatchedResults.map(result => (
                <ResultCard key={result.rule.id} result={result} />
              ))}
            </div>
          </div>
        )}

        {results.length === 0 && (
          <div className="text-center py-12 border border-dashed rounded-lg">
            <p className="text-muted-foreground">
              No rules available. Please create rules first.
            </p>
            <Link to="/rules">
              <Button className="mt-4">Go to Rule Management</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

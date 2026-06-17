import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import type { TelemetryData } from '@/types/threat';
import { Play, RotateCcw, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'cyber-threat-analyzer-telemetry';

export default function TelemetryPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [telemetry, setTelemetry] = useState<TelemetryData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return getDefaultTelemetry();
      }
    }
    return getDefaultTelemetry();
  });

  function getDefaultTelemetry(): TelemetryData {
    return {
      failedLogins: 0,
      distinctIPs: 0,
      portScans: 0,
      c2Connections: 0,
      trafficSpike: 0,
      processAnomaly: false,
      highCPU: false
    };
  }

  const handleRunInference = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(telemetry));
    toast({
      title: 'Inference Running',
      description: 'Analyzing telemetry data against all rules...'
    });
    navigate('/results');
  };

  const handleClear = () => {
    setTelemetry(getDefaultTelemetry());
    toast({
      title: 'Telemetry Cleared',
      description: 'All input values have been reset'
    });
  };

  const updateField = <K extends keyof TelemetryData>(
    field: K,
    value: TelemetryData[K]
  ) => {
    setTelemetry(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-3xl font-bold">Telemetry Input</h1>
            </div>
            <p className="text-muted-foreground">
              Enter security metrics and system telemetry data
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Security Metrics</CardTitle>
            <CardDescription>
              Input current telemetry data from your security monitoring systems
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="failedLogins">Failed Login Attempts</Label>
                <Input
                  id="failedLogins"
                  type="number"
                  min="0"
                  value={telemetry.failedLogins}
                  onChange={(e) => updateField('failedLogins', Number(e.target.value))}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Number of failed authentication attempts
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="distinctIPs">Distinct IP Addresses</Label>
                <Input
                  id="distinctIPs"
                  type="number"
                  min="0"
                  value={telemetry.distinctIPs}
                  onChange={(e) => updateField('distinctIPs', Number(e.target.value))}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Number of unique IP addresses detected
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="portScans">Port Scan Count</Label>
                <Input
                  id="portScans"
                  type="number"
                  min="0"
                  value={telemetry.portScans}
                  onChange={(e) => updateField('portScans', Number(e.target.value))}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Number of port scanning attempts detected
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="c2Connections">C2 Server Connections</Label>
                <Input
                  id="c2Connections"
                  type="number"
                  min="0"
                  value={telemetry.c2Connections}
                  onChange={(e) => updateField('c2Connections', Number(e.target.value))}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Outbound connections to known C2 servers
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="trafficSpike">Traffic Spike Percentage</Label>
                <Input
                  id="trafficSpike"
                  type="number"
                  min="0"
                  max="1000"
                  value={telemetry.trafficSpike}
                  onChange={(e) => updateField('trafficSpike', Number(e.target.value))}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Percentage increase in network traffic
                </p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-sm font-medium mb-4">System Anomalies</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="processAnomaly"
                    checked={telemetry.processAnomaly}
                    onCheckedChange={(checked) =>
                      updateField('processAnomaly', checked === true)
                    }
                  />
                  <div className="space-y-1">
                    <Label htmlFor="processAnomaly" className="cursor-pointer">
                      Process Anomaly Detected
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Unusual or suspicious process behavior identified
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="highCPU"
                    checked={telemetry.highCPU}
                    onCheckedChange={(checked) =>
                      updateField('highCPU', checked === true)
                    }
                  />
                  <div className="space-y-1">
                    <Label htmlFor="highCPU" className="cursor-pointer">
                      High CPU Usage
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Abnormally high CPU utilization detected
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-6">
              <Button onClick={handleRunInference} className="flex-1">
                <Play className="w-4 h-4 mr-2" />
                Run Inference
              </Button>
              <Button onClick={handleClear} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg">Quick Test Scenarios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              onClick={() => {
                setTelemetry({
                  failedLogins: 15,
                  distinctIPs: 5,
                  portScans: 3,
                  c2Connections: 0,
                  trafficSpike: 50,
                  processAnomaly: false,
                  highCPU: false
                });
                toast({ title: 'Scenario Loaded', description: 'Brute force attack scenario' });
              }}
              variant="outline"
              className="w-full justify-start"
            >
              Brute Force Attack Scenario
            </Button>
            <Button
              onClick={() => {
                setTelemetry({
                  failedLogins: 8,
                  distinctIPs: 75,
                  portScans: 25,
                  c2Connections: 0,
                  trafficSpike: 150,
                  processAnomaly: false,
                  highCPU: false
                });
                toast({ title: 'Scenario Loaded', description: 'Distributed attack scenario' });
              }}
              variant="outline"
              className="w-full justify-start"
            >
              Distributed Attack Scenario
            </Button>
            <Button
              onClick={() => {
                setTelemetry({
                  failedLogins: 2,
                  distinctIPs: 3,
                  portScans: 5,
                  c2Connections: 2,
                  trafficSpike: 80,
                  processAnomaly: true,
                  highCPU: true
                });
                toast({ title: 'Scenario Loaded', description: 'Critical compromise scenario' });
              }}
              variant="outline"
              className="w-full justify-start"
            >
              Critical Compromise Scenario
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

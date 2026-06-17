import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Shield, FileText, Activity, BarChart3, ArrowRight, Bot, Search, Newspaper } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/e74a7489-e910-4b92-bf2e-483c283b28e1.jpg"
            alt="Digital shield protection cybersecurity"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        </div>
        
        <div className="relative z-10 p-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-4 py-12">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full backdrop-blur-sm border border-primary/20">
                  <Shield className="w-16 h-16 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl xl:text-5xl font-bold text-foreground">
                Cyber Threat Analyzer
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Expert System for Real-Time Security Threat Detection
              </p>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                An intelligent rule-based inference system that analyzes cybersecurity telemetry data
                to detect threats, assess severity levels, and provide actionable recommendations
                for your security operations.
              </p>
            </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/e8a5fcf9-ef2d-45e9-968f-f055d945c235.jpg"
                alt="Firewall protection and network security"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <FileText className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">Rule Management</CardTitle>
                  <CardDescription className="text-gray-200">Define & manage security rules</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Create, edit, and organize cybersecurity detection rules with custom conditions,
                severity levels, and response actions.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Add multiple conditions per rule</li>
                <li>Set severity levels (Low to Critical)</li>
                <li>Enable/disable rules dynamically</li>
                <li>Reset to default rule set</li>
              </ul>
              <Link to="/rules">
                <Button className="w-full">
                  Manage Rules
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/1efb1833-08ec-4013-8f8e-dfc05974c4b0.jpg"
                alt="Network traffic analysis and visualization"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <Activity className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">Telemetry Input</CardTitle>
                  <CardDescription className="text-gray-200">Enter security metrics</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Input real-time security telemetry data including failed logins, network activity,
                and system anomalies for analysis.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Failed login attempts</li>
                <li>Network traffic patterns</li>
                <li>Port scanning activity</li>
                <li>System resource anomalies</li>
              </ul>
              <Link to="/telemetry">
                <Button className="w-full">
                  Input Telemetry
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/13a6fe13-e351-4bed-8c5f-44bb728ebe46.jpg"
                alt="Cyber attack detection and warning alerts"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <BarChart3 className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">Threat Analysis</CardTitle>
                  <CardDescription className="text-gray-200">View detection results</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Review comprehensive threat detection results with confidence scores,
                severity assessments, and recommended actions.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Real-time threat matching</li>
                <li>Confidence score calculation</li>
                <li>Severity-based prioritization</li>
                <li>Actionable recommendations</li>
              </ul>
              <Link to="/results">
                <Button className="w-full">
                  View Results
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center">AI-Powered Security Tools</h2>
          <p className="text-center text-muted-foreground">
            Enhanced with artificial intelligence for advanced threat analysis
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/a051f871-0b68-468e-90ae-be1c5970fb3b.jpg"
                alt="AI chatbot assistant interface"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <Bot className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">AI Security Advisor</CardTitle>
                  <CardDescription className="text-gray-200">Chat with AI expert</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Get instant answers to your cybersecurity questions from an AI-powered
                security expert trained on the latest threat intelligence.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Ask security questions</li>
                <li>Get mitigation strategies</li>
                <li>Understand vulnerabilities</li>
                <li>Learn best practices</li>
              </ul>
              <Link to="/advisor">
                <Button className="w-full">
                  Chat with AI
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/a1e4b1bd-d13e-48e0-b158-20199e3fea4c.jpg"
                alt="Artificial intelligence search engine"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <Search className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">Threat Intelligence</CardTitle>
                  <CardDescription className="text-gray-200">Search CVEs & threats</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Search for detailed information about CVEs, vulnerabilities, attack patterns,
                and threat actors with AI-powered web search.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>CVE lookup and analysis</li>
                <li>Vulnerability research</li>
                <li>Attack pattern details</li>
                <li>Mitigation guidance</li>
              </ul>
              <Link to="/threat-search">
                <Button className="w-full">
                  Search Threats
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border-primary/20 overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src="https://miaoda-site-img.s3cdn.medo.dev/images/c237a8b3-ae33-4ba4-8528-b25ba9c152a6.jpg"
                alt="Cybersecurity news feed digital display"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="p-2 bg-primary/90 rounded-lg backdrop-blur-sm">
                  <Newspaper className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-white">Security News</CardTitle>
                  <CardDescription className="text-gray-200">Latest cyber threats</CardDescription>
                </div>
              </div>
            </div>
            <CardContent className="space-y-4 pt-4">
              <p className="text-sm text-muted-foreground">
                Stay updated with the latest cybersecurity news, data breaches,
                vulnerabilities, and security advisories from trusted sources.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Latest security news</li>
                <li>Breach notifications</li>
                <li>Vulnerability alerts</li>
                <li>Industry updates</li>
              </ul>
              <Link to="/news">
                <Button className="w-full">
                  View News
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card/50 border-primary/30">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
            <CardDescription>Understanding the inference process</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="font-semibold">Define Rules</h3>
                <p className="text-sm text-muted-foreground">
                  Create security rules with specific conditions and thresholds
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="font-semibold">Input Data</h3>
                <p className="text-sm text-muted-foreground">
                  Enter telemetry data from your security monitoring systems
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="font-semibold">Run Inference</h3>
                <p className="text-sm text-muted-foreground">
                  The system evaluates all rules against your data automatically
                </p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <h3 className="font-semibold">Take Action</h3>
                <p className="text-sm text-muted-foreground">
                  Review threats and follow recommended security actions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

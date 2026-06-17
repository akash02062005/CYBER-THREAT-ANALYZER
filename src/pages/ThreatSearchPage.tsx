import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { searchThreatIntelligence } from '@/services/api-service';
import { ArrowLeft, Search, Shield, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';

export default function ThreatSearchPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!query.trim() || isSearching) return;

    setIsSearching(true);
    setResult('');

    try {
      const stream = await searchThreatIntelligence(query);
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonStr = line.slice(6);
              if (jsonStr.trim() === '[DONE]') continue;
              
              const data = JSON.parse(jsonStr);
              const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
              
              if (text) {
                accumulatedText += text;
                setResult(accumulatedText);
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error) {
      toast({
        title: 'Search Failed',
        description: 'Failed to search threat intelligence. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSearching(false);
    }
  };

  const exampleSearches = [
    'CVE-2024-21413 Outlook vulnerability',
    'Ransomware attack trends 2024',
    'Log4Shell vulnerability mitigation',
    'APT29 tactics and techniques',
    'Zero-day exploits in web browsers'
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Shield className="w-8 h-8 text-primary" />
                Threat Intelligence Search
              </h1>
            </div>
            <p className="text-muted-foreground">
              Search for CVEs, vulnerabilities, attack patterns, and threat intelligence
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Threat Intelligence</CardTitle>
            <CardDescription>
              Enter a CVE ID, threat name, vulnerability, or security topic to get detailed information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="e.g., CVE-2024-1234, ransomware, SQL injection..."
                disabled={isSearching}
              />
              <Button onClick={handleSearch} disabled={isSearching || !query.trim()}>
                {isSearching ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </div>

            {!result && !isSearching && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Example searches:</p>
                <div className="flex flex-wrap gap-2">
                  {exampleSearches.map((example, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setQuery(example)}
                      className="text-xs"
                    >
                      {example}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {(result || isSearching) && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isSearching ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5 text-primary" />
                    Search Results
                  </>
                )}
              </CardTitle>
              <CardDescription>
                AI-powered threat intelligence from across the web
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSearching && !result ? (
                <div className="space-y-3">
                  <div className="h-4 bg-muted rounded animate-pulse" />
                  <div className="h-4 bg-muted rounded animate-pulse w-5/6" />
                  <div className="h-4 bg-muted rounded animate-pulse w-4/6" />
                </div>
              ) : (
                <MarkdownRenderer content={result} />
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

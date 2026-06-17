import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SeverityBadge } from './SeverityBadge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { InferenceResult } from '@/types/threat';
import { ChevronDown, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';

interface ResultCardProps {
  result: InferenceResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className={`transition-all ${result.matched ? 'border-primary shadow-md' : 'opacity-70'}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{result.rule.name}</CardTitle>
              {result.matched ? (
                <Badge className="bg-primary text-primary-foreground">MATCH</Badge>
              ) : (
                <Badge variant="outline">NO MATCH</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{result.rule.description}</p>
          </div>
          <SeverityBadge severity={result.rule.severity} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <span className="text-sm font-medium">Confidence Score</span>
          <div className="flex items-center gap-2">
            <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
            <span className="text-sm font-bold">{result.confidence}%</span>
          </div>
        </div>

        {result.matched && (
          <>
            <div>
              <p className="text-sm font-medium mb-2">Response:</p>
              <p className="text-sm text-muted-foreground">{result.rule.response}</p>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Recommended Actions:</p>
              <ul className="list-disc list-inside space-y-1">
                {result.rule.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-muted-foreground">
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            View Condition Details
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 space-y-2">
            {result.conditionResults.map((condResult, index) => (
              <div
                key={condResult.condition.id}
                className={`flex items-center justify-between p-2 rounded border ${
                  condResult.passed ? 'bg-severity-low/10 border-severity-low' : 'bg-muted border-border'
                }`}
              >
                <div className="flex items-center gap-2">
                  {condResult.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-severity-low" />
                  ) : (
                    <XCircle className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className="text-xs">
                    Condition {index + 1}: {condResult.condition.fact} {condResult.condition.operator}{' '}
                    {String(condResult.condition.value)}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  Actual: {String(condResult.actualValue)}
                </span>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SeverityBadge } from './SeverityBadge';
import type { Rule } from '@/types/threat';
import { Edit, Trash2, Power, PowerOff } from 'lucide-react';

interface RuleCardProps {
  rule: Rule;
  onEdit: (rule: Rule) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, enabled: boolean) => void;
}

export function RuleCard({ rule, onEdit, onDelete, onToggle }: RuleCardProps) {
  return (
    <Card className={`transition-all hover:shadow-lg ${!rule.enabled ? 'opacity-60' : ''}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{rule.name}</CardTitle>
              {!rule.enabled && (
                <Badge variant="outline" className="text-xs">
                  Disabled
                </Badge>
              )}
            </div>
            <CardDescription>{rule.description}</CardDescription>
          </div>
          <SeverityBadge severity={rule.severity} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium mb-2">Conditions:</p>
          <div className="space-y-1">
            {rule.conditions.map((condition, index) => (
              <div key={condition.id} className="text-xs text-muted-foreground pl-4 border-l-2 border-primary">
                {index + 1}. {condition.fact} {condition.operator} {String(condition.value)}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Response:</p>
          <p className="text-sm text-muted-foreground">{rule.response}</p>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Recommendations:</p>
          <ul className="list-disc list-inside space-y-1">
            {rule.recommendations.map((rec, index) => (
              <li key={index} className="text-xs text-muted-foreground">
                {rec}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            onClick={() => onToggle(rule.id, !rule.enabled)}
            size="sm"
            variant="outline"
            className="flex-1"
          >
            {rule.enabled ? (
              <>
                <PowerOff className="w-4 h-4 mr-1" />
                Disable
              </>
            ) : (
              <>
                <Power className="w-4 h-4 mr-1" />
                Enable
              </>
            )}
          </Button>
          <Button onClick={() => onEdit(rule)} size="sm" variant="outline">
            <Edit className="w-4 h-4 mr-1" />
            Edit
          </Button>
          <Button
            onClick={() => onDelete(rule.id)}
            size="sm"
            variant="destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

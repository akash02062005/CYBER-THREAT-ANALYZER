import { Badge } from '@/components/ui/badge';
import type { SeverityLevel } from '@/types/threat';
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';

interface SeverityBadgeProps {
  severity: SeverityLevel;
  showIcon?: boolean;
}

export function SeverityBadge({ severity, showIcon = true }: SeverityBadgeProps) {
  const config = {
    Critical: {
      className: 'bg-severity-critical text-white border-severity-critical',
      icon: AlertTriangle
    },
    High: {
      className: 'bg-severity-high text-white border-severity-high',
      icon: AlertCircle
    },
    Medium: {
      className: 'bg-severity-medium text-white border-severity-medium',
      icon: Info
    },
    Low: {
      className: 'bg-severity-low text-white border-severity-low',
      icon: CheckCircle
    }
  };

  const { className, icon: Icon } = config[severity];

  return (
    <Badge className={className} variant="outline">
      {showIcon && <Icon className="w-3 h-3 mr-1" />}
      {severity}
    </Badge>
  );
}

import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Condition, FactKey, Operator } from '@/types/threat';
import { Plus, Trash2 } from 'lucide-react';

interface ConditionBuilderProps {
  conditions: Condition[];
  onChange: (conditions: Condition[]) => void;
}

const factOptions: { value: FactKey; label: string; type: 'number' | 'boolean' }[] = [
  { value: 'failedLogins', label: 'Failed Login Attempts', type: 'number' },
  { value: 'distinctIPs', label: 'Distinct IP Addresses', type: 'number' },
  { value: 'portScans', label: 'Port Scan Count', type: 'number' },
  { value: 'c2Connections', label: 'C2 Server Connections', type: 'number' },
  { value: 'trafficSpike', label: 'Traffic Spike (%)', type: 'number' },
  { value: 'processAnomaly', label: 'Process Anomaly Detected', type: 'boolean' },
  { value: 'highCPU', label: 'High CPU Usage', type: 'boolean' }
];

const operatorOptions: { value: Operator; label: string }[] = [
  { value: '>=', label: 'Greater than or equal (≥)' },
  { value: '<=', label: 'Less than or equal (≤)' },
  { value: '>', label: 'Greater than (>)' },
  { value: '<', label: 'Less than (<)' },
  { value: '==', label: 'Equal to (=)' },
  { value: '!=', label: 'Not equal to (≠)' }
];

export function ConditionBuilder({ conditions, onChange }: ConditionBuilderProps) {
  const addCondition = () => {
    const newCondition: Condition = {
      id: `cond-${Date.now()}`,
      fact: 'failedLogins',
      operator: '>=',
      value: 0
    };
    onChange([...conditions, newCondition]);
  };

  const removeCondition = (id: string) => {
    onChange(conditions.filter(c => c.id !== id));
  };

  const updateCondition = (id: string, updates: Partial<Condition>) => {
    onChange(
      conditions.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const getFactType = (fact: FactKey): 'number' | 'boolean' => {
    return factOptions.find(f => f.value === fact)?.type || 'number';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Conditions</Label>
        <Button onClick={addCondition} size="sm" variant="outline">
          <Plus className="w-4 h-4 mr-1" />
          Add Condition
        </Button>
      </div>

      {conditions.length === 0 && (
        <div className="text-center py-8 text-muted-foreground border border-dashed rounded-lg">
          No conditions defined. Click "Add Condition" to start.
        </div>
      )}

      {conditions.map((condition, index) => {
        const factType = getFactType(condition.fact);
        
        return (
          <div key={condition.id} className="p-4 border rounded-lg bg-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Condition {index + 1}
              </span>
              <Button
                onClick={() => removeCondition(condition.id)}
                size="sm"
                variant="ghost"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label className="text-xs">Fact</Label>
                <Select
                  value={condition.fact}
                  onValueChange={(value: FactKey) => {
                    const newFactType = getFactType(value);
                    updateCondition(condition.id, {
                      fact: value,
                      value: newFactType === 'boolean' ? false : 0
                    });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {factOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Operator</Label>
                <Select
                  value={condition.operator}
                  onValueChange={(value: Operator) =>
                    updateCondition(condition.id, { operator: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {operatorOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Value</Label>
                {factType === 'boolean' ? (
                  <div className="flex items-center h-10 px-3 border rounded-md bg-input">
                    <Checkbox
                      checked={condition.value === true}
                      onCheckedChange={(checked) =>
                        updateCondition(condition.id, { value: checked === true })
                      }
                    />
                    <Label className="ml-2 text-sm cursor-pointer">
                      {condition.value ? 'True' : 'False'}
                    </Label>
                  </div>
                ) : (
                  <Input
                    type="number"
                    value={condition.value as number}
                    onChange={(e) =>
                      updateCondition(condition.id, { value: Number(e.target.value) })
                    }
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

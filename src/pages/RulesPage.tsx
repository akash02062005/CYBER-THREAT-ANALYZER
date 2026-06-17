import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRules } from '@/hooks/use-rules';
import { RuleCard } from '@/components/threat/RuleCard';
import { ConditionBuilder } from '@/components/threat/ConditionBuilder';
import type { Rule, SeverityLevel, Condition } from '@/types/threat';
import { Plus, RotateCcw, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function RulesPage() {
  const { rules, addRule, updateRule, deleteRule, resetToDefaults } = useRules();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<Rule | null>(null);

  const [formData, setFormData] = useState<{
    name: string;
    description: string;
    severity: SeverityLevel;
    conditions: Condition[];
    response: string;
    recommendations: string;
  }>({
    name: '',
    description: '',
    severity: 'Medium',
    conditions: [],
    response: '',
    recommendations: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      severity: 'Medium',
      conditions: [],
      response: '',
      recommendations: ''
    });
    setEditingRule(null);
  };

  const handleEdit = (rule: Rule) => {
    setEditingRule(rule);
    setFormData({
      name: rule.name,
      description: rule.description,
      severity: rule.severity,
      conditions: rule.conditions,
      response: rule.response,
      recommendations: rule.recommendations.join('\n')
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Rule name is required',
        variant: 'destructive'
      });
      return;
    }

    if (formData.conditions.length === 0) {
      toast({
        title: 'Validation Error',
        description: 'At least one condition is required',
        variant: 'destructive'
      });
      return;
    }

    const recommendations = formData.recommendations
      .split('\n')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    if (editingRule) {
      updateRule(editingRule.id, {
        name: formData.name,
        description: formData.description,
        severity: formData.severity,
        conditions: formData.conditions,
        response: formData.response,
        recommendations
      });
      toast({
        title: 'Rule Updated',
        description: `"${formData.name}" has been updated successfully`
      });
    } else {
      const newRule: Rule = {
        id: `rule-${Date.now()}`,
        name: formData.name,
        description: formData.description,
        severity: formData.severity,
        conditions: formData.conditions,
        response: formData.response,
        recommendations,
        enabled: true
      };
      addRule(newRule);
      toast({
        title: 'Rule Created',
        description: `"${formData.name}" has been created successfully`
      });
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const rule = rules.find(r => r.id === id);
    deleteRule(id);
    toast({
      title: 'Rule Deleted',
      description: `"${rule?.name}" has been removed`
    });
  };

  const handleToggle = (id: string, enabled: boolean) => {
    updateRule(id, { enabled });
    const rule = rules.find(r => r.id === id);
    toast({
      title: enabled ? 'Rule Enabled' : 'Rule Disabled',
      description: `"${rule?.name}" is now ${enabled ? 'active' : 'inactive'}`
    });
  };

  const handleReset = () => {
    resetToDefaults();
    toast({
      title: 'Rules Reset',
      description: 'All rules have been reset to defaults'
    });
  };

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
              <h1 className="text-3xl font-bold">Rule Management</h1>
            </div>
            <p className="text-muted-foreground">
              Define and manage cybersecurity detection rules
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Rule
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingRule ? 'Edit Rule' : 'Create New Rule'}
                  </DialogTitle>
                  <DialogDescription>
                    Define conditions and responses for threat detection
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Rule Name</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Brute Force Attack Detection"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what this rule detects"
                      rows={2}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Severity Level</Label>
                    <Select
                      value={formData.severity}
                      onValueChange={(value: SeverityLevel) =>
                        setFormData({ ...formData, severity: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <ConditionBuilder
                    conditions={formData.conditions}
                    onChange={(conditions) => setFormData({ ...formData, conditions })}
                  />

                  <div className="space-y-2">
                    <Label>Threat Response</Label>
                    <Input
                      value={formData.response}
                      onChange={(e) => setFormData({ ...formData, response: e.target.value })}
                      placeholder="e.g., Potential brute force attack detected"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Recommendations (one per line)</Label>
                    <Textarea
                      value={formData.recommendations}
                      onChange={(e) => setFormData({ ...formData, recommendations: e.target.value })}
                      placeholder="Enter each recommendation on a new line"
                      rows={4}
                    />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleSubmit} className="flex-1">
                      {editingRule ? 'Update Rule' : 'Create Rule'}
                    </Button>
                    <Button
                      onClick={() => {
                        setIsDialogOpen(false);
                        resetForm();
                      }}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {rules.map(rule => (
            <RuleCard
              key={rule.id}
              rule={rule}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {rules.length === 0 && (
          <div className="text-center py-12 border border-dashed rounded-lg">
            <p className="text-muted-foreground">No rules defined yet. Create your first rule to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import type { Rule } from '@/types/threat';
import { getDefaultRules } from '@/lib/inference-engine';

const STORAGE_KEY = 'cyber-threat-analyzer-rules';

export function useRules() {
  const [rules, setRules] = useState<Rule[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return getDefaultRules();
      }
    }
    return getDefaultRules();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
  }, [rules]);

  const addRule = (rule: Rule) => {
    setRules(prev => [...prev, rule]);
  };

  const updateRule = (id: string, updates: Partial<Rule>) => {
    setRules(prev =>
      prev.map(rule => (rule.id === id ? { ...rule, ...updates } : rule))
    );
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(rule => rule.id !== id));
  };

  const resetToDefaults = () => {
    setRules(getDefaultRules());
  };

  return {
    rules,
    addRule,
    updateRule,
    deleteRule,
    resetToDefaults
  };
}

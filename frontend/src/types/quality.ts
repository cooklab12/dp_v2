// Quality types matching backend models

export type RuleType = 'NOT_NULL' | 'UNIQUE' | 'RANGE' | 'PATTERN' | 'REFERENCE' | 'CUSTOM_SQL' | 'BUSINESS_RULE' | 'COMPLETENESS' | 'ACCURACY' | 'CONSISTENCY';
export type RuleSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type RuleStatus = 'DRAFT' | 'PENDING_REVIEW' | 'APPROVED' | 'ACTIVE' | 'INACTIVE' | 'REJECTED';

export interface QualityRule {
  id: string;
  name: string;
  description: string;
  type: RuleType;
  targetTable: string;
  targetColumn: string;
  condition: string;
  severity: RuleSeverity;
  status: RuleStatus;
  createdBy: string;
  createdDate: string;
  lastRun: string | null;
  passRate: number;
  totalRecords: number;
  failedRecords: number;
  tags: string[];
  domain: string;
  sqlDefinition: string;
}

export interface QualityMetrics {
  totalRules: number;
  activeRules: number;
  draftRules: number;
  pendingReview: number;
  criticalSeverity: number;
  highSeverity: number;
  mediumSeverity: number;
  lowSeverity: number;
  avgPassRate: number;
  totalExecutions: number;
  failedExecutions: number;
  rulesByType: Record<string, number>;
  executionTrend: Array<{
    date: string;
    passed: number;
    failed: number;
  }>;
}

export interface RuleExecution {
  executionId: string;
  timestamp: string;
  status: 'PASSED' | 'FAILED';
  totalRecords: number;
  failedRecords: number;
  passRate: number;
  executionTime: number;
}

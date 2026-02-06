// Operations types

export interface DashboardMetrics {
  totalRules: number;
  activeRules: number;
  activePipelines: number;
  dataQualityScore: number;
  failedJobs24h: number;
  totalJobs24h: number;
  qualityTrend: Array<{
    date: string;
    score: number;
    passed: number;
    failed: number;
  }>;
  rulesByStatus: Record<string, number>;
  topFailedRules: Array<{
    id: string;
    name: string;
    failCount: number;
    passRate: number;
    lastFailure: string;
  }>;
  pipelineExecutionTimes: Array<{
    name: string;
    avgTime: number;
    lastRun: string;
    status: string;
  }>;
  recentAlerts: Alert[];
  systemHealth: SystemHealth;
}

export interface Alert {
  id: string;
  message: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  acknowledged: boolean;
}

export interface SystemHealth {
  overall: string;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  services: Array<{
    name: string;
    status: string;
    uptime: number;
  }>;
}

export interface JobExecution {
  id: string;
  name: string;
  type: string;
  status: string;
  startTime: string;
  duration: number;
  recordsProcessed: number;
}

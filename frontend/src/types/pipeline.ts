// Pipeline types

export interface Pipeline {
  id: string;
  name: string;
  description: string;
  source: string;
  target: string;
  status: 'ACTIVE' | 'PAUSED' | 'ERROR' | 'RUNNING';
  schedule: string;
  lastRun: string;
  nextRun: string;
  avgDuration: number;
  recordsProcessed: number;
  successRate: number;
  createdBy: string;
  createdDate: string;
  domain: string;
}

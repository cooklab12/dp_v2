// Profiling types matching backend models

export interface ColumnStatistics {
  name: string;
  dataType: string;
  nullCount: number;
  nullPercentage: number;
  distinctCount?: number;
  uniqueCount?: number;
  minValue?: any;
  maxValue?: any;
  meanValue?: number;
  medianValue?: number;
  stdDevValue?: number;
  avgLength?: number;
  minLength?: number;
  maxLength?: number;
  topValues?: ValueDistribution[];
  distribution?: ValueDistribution[];
}

export interface ValueDistribution {
  value: string;
  count: number;
  percentage: number;
}

export interface QualityIssue {
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  type: string;
  column: string;
  description: string;
  affectedRows: number;
  percentage: number;
}

export interface DataCorrelation {
  column1: string;
  column2: string;
  correlationCoefficient: number;
  strength: 'STRONG' | 'MODERATE' | 'WEAK' | 'NONE';
}

export interface ProfilingReport {
  tableId: string;
  tableName: string;
  domain: string;
  profiledAt: string;
  rowCount: number;
  columnCount: number;
  nullCount: number;
  duplicateCount: number;
  completenessScore: number;
  columnStatistics: ColumnStatistics[];
  qualityIssues: QualityIssue[];
  correlations: DataCorrelation[];
}

// Lineage types matching backend models

export interface LineageNode {
  id: string;
  type: 'SOURCE' | 'TABLE' | 'VIEW' | 'SYSTEM';
  label: string;
  layer: 'BRONZE' | 'SILVER' | 'GOLD' | 'EXTERNAL';
  system: string;
  domain: string;
  metadata?: NodeMetadata;
}

export interface NodeMetadata {
  owner?: string;
  rowCount?: number;
  lastUpdated?: string;
  description?: string;
}

export interface LineageEdge {
  id: string;
  source: string;
  target: string;
  transformationType: 'FULL_LOAD' | 'INCREMENTAL' | 'MERGE' | 'AGGREGATE' | 'JOIN' | 'CLEANING' | 'ENRICHMENT' | 'FILTER';
  schedule: string;
  isActive: boolean;
}

export interface UpstreamSystem {
  id: string;
  name: string;
  type: string;
  connectionType: string;
  status: string;
  lastSync: string;
  tableCount: number;
}

export interface DataTransformation {
  id: string;
  name: string;
  sourceLayer: string;
  targetLayer: string;
  type: string;
  description: string;
  rules: string[];
  status: string;
  recordsProcessed: number;
  lastRun: string;
}

export interface LineageGraph {
  tableId: string;
  tableName: string;
  domain: string;
  currentLayer: 'BRONZE' | 'SILVER' | 'GOLD';
  nodes: LineageNode[];
  edges: LineageEdge[];
  upstreamSystems: UpstreamSystem[];
  transformations: DataTransformation[];
}

export interface LineageMetrics {
  totalTables: number;
  bronzeTables: number;
  silverTables: number;
  goldTables: number;
  upstreamSystems: number;
  activeTransformations: number;
  dailyDataVolume: string;
  totalPipelines: number;
}

export interface ColumnLineage {
  sourceColumnId: string;
  sourceColumnName: string;
  sourceTable: string;
  sourceLayer: string;
  targetColumnId: string;
  targetColumnName: string;
  targetTable: string;
  targetLayer: string;
  transformationLogic: TransformationLogic;
  transformations: string[];
  dataType: string;
  isPrimaryKey: boolean;
}

export interface TransformationLogic {
  type: 'DIRECT' | 'MERGE' | 'SPLIT' | 'CALCULATE' | 'AGGREGATE' | 'CLEAN' | 'ENRICHMENT';
  sqlExpression: string;
  businessRule: string;
  appliedRules: string[];
}

export interface TableDependency {
  table: string;
  dependsOn: string[];
  layer: string;
  upstreamTables: string[];
  upstreamSystems: string[];
}

export interface ColumnRule {
  columnName: string;
  sourceLayer: string;
  targetLayer: string;
  rules: string[];
  sqlLogic: string;
  dataQualityCheck: string;
}

export interface TransformationSQL {
  layer: string;
  description: string;
  sql: string;
}

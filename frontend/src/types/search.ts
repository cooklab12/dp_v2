// Search result types matching backend models

export interface CatalogResult {
  id: string;
  tableName: string;
  domain: string;
  description: string;
  owner: string;
  tags: string[];
  matchType: 'table_name' | 'column' | 'description' | 'tag';
  matchedText: string;
}

export interface RuleResult {
  id: string;
  name: string;
  description: string;
  type: string;
  targetTable: string;
  targetColumn: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'ACTIVE' | 'INACTIVE' | 'DRAFT';
  createdBy: string;
  passRate: number;
  matchType: 'name' | 'description' | 'target';
}

export interface MarketplaceResult {
  id: string;
  name: string;
  description: string;
  provider: string;
  status: 'ACTIVE' | 'DEPRECATED' | 'BETA';
  version: string;
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  consumers: number;
  domain: string;
  tags: string[];
}

export interface WikiResult {
  id: string;
  title: string;
  body: string;
  author: string;
  tags: string[];
  votes: number;
  answerCount: number;
  status: 'ANSWERED' | 'UNANSWERED';
  matchType: 'title' | 'body' | 'tags';
}

export interface PipelineResult {
  id: string;
  name: string;
  description: string;
  status: 'ACTIVE' | 'INACTIVE' | 'ERROR';
  sourceType: string;
  targetType: string;
  domain: string;
  lastRun: string;
}

export interface SearchResult {
  query: string;
  dataCatalog: CatalogResult[];
  rules: RuleResult[];
  marketplace: MarketplaceResult[];
  wiki: WikiResult[];
  pipelines: PipelineResult[];
}

// API request/response types
export interface SearchFilters {
  domain?: string;
  type?: string;
  owner?: string;
  lastModified?: string;
}

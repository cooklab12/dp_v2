// Marketplace types matching backend models

export interface ApiParameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
  defaultValue?: string;
}

export interface ApiResponse {
  code: number;
  description: string;
  example?: any;
}

export interface ApiDocumentation {
  overview: string;
  authenticationDetails?: string;
  headers?: Record<string, string>;
  parameters?: ApiParameter[];
  responses?: ApiResponse[];
}

export interface ApiExample {
  title: string;
  request: string;
  response: string;
}

export interface MarketplaceApi {
  id: string;
  name: string;
  description: string;
  provider: string;
  status: 'ACTIVE' | 'DEPRECATED' | 'BETA' | 'RETIRED';
  version: string;
  endpoint: string;
  method: string;
  authentication: string;
  sla: string;
  consumers: number;
  domain: string;
  tags: string[];
  lastUpdated: string;
  createdAt: string;
  documentation?: ApiDocumentation;
  examples?: ApiExample[];
  dependencies?: string[];
}

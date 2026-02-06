import axios from 'axios';
import {
  SearchResult,
  SearchFilters
} from '@/types/search';
import {
  Domain,
  Table
} from '@/types/catalog';
import {
  ProfilingReport
} from '@/types/profiling';
import {
  MarketplaceApi
} from '@/types/marketplace';
import {
  LineageGraph,
  ColumnLineage,
  TableDependency,
  ColumnRule,
  TransformationSQL
} from '@/types/lineage';
import {
  Question,
  QuestionSummary,
  AIResponse,
  ExpertGroup,
  GroupDetails
} from '@/types/wiki';
import {
  QualityRule,
  QualityMetrics,
  RuleExecution
} from '@/types/quality';
import {
  DashboardMetrics,
  Alert,
  SystemHealth,
  JobExecution
} from '@/types/operations';
import {
  Pipeline
} from '@/types/pipeline';
import {
  AccessRequest
} from '@/types/access';
import {
  LegacyApplication
} from '@/types/legacy';
import {
  UserDashboard
} from '@/types/dashboard';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token here if needed in the future
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      // Error setting up request
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Search API
export const searchApi = {
  /**
   * Universal search across all modules
   * @param query - Search query string
   * @param filters - Optional filters object
   */
  universalSearch: async (query: string, filters?: SearchFilters): Promise<SearchResult> => {
    const response = await api.get<SearchResult>('/search', {
      params: {
        q: query,
        ...filters
      }
    });
    return response.data;
  },

  /**
   * Get search suggestions for autocomplete
   * @param query - Partial search query
   */
  getSuggestions: async (query: string): Promise<string[]> => {
    const response = await api.get<string[]>('/search/suggestions', {
      params: { q: query }
    });
    return response.data;
  }
};

// Catalog API
export const catalogApi = {
  /**
   * Get all domains
   */
  getDomains: async (): Promise<Domain[]> => {
    const response = await api.get<Domain[]>('/catalog/domains');
    return response.data;
  },

  /**
   * Get all tables, optionally filtered by domain
   * @param domain - Optional domain filter
   */
  getTables: async (domain?: string): Promise<Table[]> => {
    const response = await api.get<Table[]>('/catalog/tables', {
      params: domain ? { domain } : undefined
    });
    return response.data;
  },

  /**
   * Get table details by ID
   * @param id - Table ID
   */
  getTableDetails: async (id: string): Promise<Table> => {
    const response = await api.get<Table>(`/catalog/tables/${id}`);
    return response.data;
  },

  /**
   * Get sample data for a table
   * @param id - Table ID
   * @param limit - Number of rows to return
   */
  getTableSample: async (id: string, limit: number = 5): Promise<Record<string, string>[]> => {
    const response = await api.get<Record<string, string>[]>(`/catalog/tables/${id}/sample`, {
      params: { limit }
    });
    return response.data;
  }
};

// Profiling API
export const profilingApi = {
  /**
   * Get all profiling reports
   */
  getAllReports: async (): Promise<ProfilingReport[]> => {
    const response = await api.get<ProfilingReport[]>('/profiling/reports');
    return response.data;
  },

  /**
   * Get profiling report for a specific table
   * @param tableId - Table ID
   */
  getTableReport: async (tableId: string): Promise<ProfilingReport> => {
    const response = await api.get<ProfilingReport>(`/profiling/tables/${tableId}/report`);
    return response.data;
  },

  /**
   * Trigger profiling for a table
   * @param tableId - Table ID
   */
  triggerProfiling: async (tableId: string): Promise<ProfilingReport> => {
    const response = await api.post<ProfilingReport>(`/profiling/tables/${tableId}/execute`);
    return response.data;
  }
};

// Marketplace API
export const marketplaceApi = {
  /**
   * Get all APIs
   * @param domain - Optional domain filter
   * @param status - Optional status filter
   */
  getAllApis: async (domain?: string, status?: string): Promise<MarketplaceApi[]> => {
    const response = await api.get<MarketplaceApi[]>('/marketplace/apis', {
      params: { domain, status }
    });
    return response.data;
  },

  /**
   * Get all domains
   */
  getAllDomains: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/marketplace/domains');
    return response.data;
  },

  /**
   * Get API details by ID
   * @param id - API ID
   */
  getApiById: async (id: string): Promise<MarketplaceApi> => {
    const response = await api.get<MarketplaceApi>(`/marketplace/apis/${id}`);
    return response.data;
  },

  /**
   * Create new API
   * @param api - API data
   */
  createApi: async (apiData: MarketplaceApi): Promise<MarketplaceApi> => {
    const response = await api.post<MarketplaceApi>('/marketplace/apis', apiData);
    return response.data;
  }
};

// Lineage API
export const lineageApi = {
  /**
   * Get lineage graph for a table
   * @param tableId - Table ID
   */
  getLineageGraph: async (tableId: string): Promise<LineageGraph> => {
    const response = await api.get<LineageGraph>(`/lineage/tables/${tableId}/graph`);
    return response.data;
  },

  /**
   * Get all lineage nodes
   */
  getAllNodes: async () => {
    const response = await api.get('/lineage/nodes');
    return response.data;
  },

  /**
   * Get all lineage edges
   */
  getAllEdges: async () => {
    const response = await api.get('/lineage/edges');
    return response.data;
  },

  /**
   * Get lineage metrics
   */
  getLineageMetrics: async () => {
    const response = await api.get('/lineage/metrics');
    return response.data;
  },

  /**
   * Get column-level lineage for a table
   * @param tableId - Table ID
   */
  getColumnLineage: async (tableId: string): Promise<ColumnLineage[]> => {
    const response = await api.get<ColumnLineage[]>(`/lineage/tables/${tableId}/column-lineage`);
    return response.data;
  },

  /**
   * Get table dependencies
   */
  getTableDependencies: async (): Promise<{ dependencies: TableDependency[] }> => {
    const response = await api.get('/lineage/tables/dependencies');
    return response.data;
  },

  /**
   * Get column transformation rules
   */
  getColumnTransformationRules: async (): Promise<{ columnRules: ColumnRule[] }> => {
    const response = await api.get('/lineage/columns/rules');
    return response.data;
  },

  /**
   * Get transformation SQL for a table
   * @param tableId - Table ID
   */
  getTransformationSQL: async (tableId: string): Promise<TransformationSQL[]> => {
    const response = await api.get<TransformationSQL[]>(`/lineage/tables/${tableId}/sql`);
    return response.data;
  }
};

// Wiki API
export const wikiApi = {
  /**
   * Get all questions
   */
  getAllQuestions: async (): Promise<QuestionSummary[]> => {
    const response = await api.get<QuestionSummary[]>('/wiki/questions');
    return response.data;
  },

  /**
   * Search questions
   * @param query - Search query
   */
  searchQuestions: async (query: string): Promise<QuestionSummary[]> => {
    const response = await api.get<QuestionSummary[]>('/wiki/questions/search', {
      params: { q: query }
    });
    return response.data;
  },

  /**
   * Get questions by domain
   * @param domain - Domain name
   */
  getQuestionsByDomain: async (domain: string): Promise<QuestionSummary[]> => {
    const response = await api.get<QuestionSummary[]>('/wiki/questions/by-domain', {
      params: { domain }
    });
    return response.data;
  },

  /**
   * Get questions by tag
   * @param tag - Tag name
   */
  getQuestionsByTag: async (tag: string): Promise<QuestionSummary[]> => {
    const response = await api.get<QuestionSummary[]>('/wiki/questions/by-tag', {
      params: { tag }
    });
    return response.data;
  },

  /**
   * Get question by ID
   * @param id - Question ID
   */
  getQuestionById: async (id: string): Promise<Question> => {
    const response = await api.get<Question>(`/wiki/questions/${id}`);
    return response.data;
  },

  /**
   * Create new question
   * @param question - Question data
   */
  createQuestion: async (question: Partial<Question>): Promise<Question> => {
    const response = await api.post<Question>('/wiki/questions', question);
    return response.data;
  },

  /**
   * Add answer to question
   * @param questionId - Question ID
   * @param answer - Answer data
   */
  addAnswer: async (questionId: string, answer: any): Promise<any> => {
    const response = await api.post(`/wiki/questions/${questionId}/answers`, answer);
    return response.data;
  },

  /**
   * Accept answer
   * @param questionId - Question ID
   * @param answerId - Answer ID
   */
  acceptAnswer: async (questionId: string, answerId: string): Promise<any> => {
    const response = await api.post(`/wiki/questions/${questionId}/answers/${answerId}/accept`);
    return response.data;
  },

  /**
   * Get all tags
   */
  getAllTags: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/wiki/tags');
    return response.data;
  },

  /**
   * Get all domains
   */
  getAllDomains: async (): Promise<string[]> => {
    const response = await api.get<string[]>('/wiki/domains');
    return response.data;
  },

  /**
   * Get wiki statistics
   */
  getWikiStats: async () => {
    const response = await api.get('/wiki/stats');
    return response.data;
  },

  /**
   * Ask AI a question
   * @param question - Question to ask AI
   */
  askAI: async (question: string): Promise<AIResponse> => {
    const response = await api.post<AIResponse>('/wiki/ai/ask', null, {
      params: { question }
    });
    return response.data;
  },

  /**
   * Check if AI can answer
   * @param question - Question to check
   */
  checkAICapability: async (question: string): Promise<{ canAnswer: boolean }> => {
    const response = await api.post<{ canAnswer: boolean }>('/wiki/ai/check', null, {
      params: { question }
    });
    return response.data;
  },

  /**
   * Get all expert groups
   */
  getGroups: async (): Promise<{ groups: ExpertGroup[] }> => {
    const response = await api.get('/wiki/groups');
    return response.data;
  },

  /**
   * Get group details
   * @param id - Group ID
   */
  getGroupById: async (id: string): Promise<GroupDetails> => {
    const response = await api.get<GroupDetails>(`/wiki/groups/${id}`);
    return response.data;
  },

  /**
   * Post question to group
   * @param groupId - Group ID
   * @param question - Question data
   */
  postToGroup: async (groupId: string, question: Partial<Question>): Promise<Question> => {
    const response = await api.post<Question>(`/wiki/groups/${groupId}/questions`, question);
    return response.data;
  }
};

// Export the axios instance for custom requests
export default api;

// Quality API
export const qualityApi = {
  /**
   * Get all quality rules
   */
  getAllRules: async (): Promise<QualityRule[]> => {
    const response = await api.get<QualityRule[]>('/quality/rules');
    return response.data;
  },

  /**
   * Get rules by status
   * @param status - Rule status
   */
  getRulesByStatus: async (status: string): Promise<QualityRule[]> => {
    const response = await api.get<QualityRule[]>(`/quality/rules/status/${status}`);
    return response.data;
  },

  /**
   * Get rule by ID
   * @param id - Rule ID
   */
  getRuleById: async (id: string): Promise<QualityRule> => {
    const response = await api.get<QualityRule>(`/quality/rules/${id}`);
    return response.data;
  },

  /**
   * Get quality metrics
   */
  getQualityMetrics: async (): Promise<QualityMetrics> => {
    const response = await api.get<QualityMetrics>('/quality/metrics');
    return response.data;
  },

  /**
   * Get rule execution history
   * @param id - Rule ID
   */
  getRuleExecutionHistory: async (id: string): Promise<RuleExecution[]> => {
    const response = await api.get<RuleExecution[]>(`/quality/rules/${id}/history`);
    return response.data;
  }
};

// Operations API
export const operationsApi = {
  /**
   * Get dashboard metrics
   */
  getDashboardMetrics: async (): Promise<DashboardMetrics> => {
    const response = await api.get<DashboardMetrics>('/operations/dashboard');
    return response.data;
  },

  /**
   * Get recent alerts
   */
  getRecentAlerts: async (): Promise<Alert[]> => {
    const response = await api.get<Alert[]>('/operations/alerts');
    return response.data;
  },

  /**
   * Get job execution history
   */
  getJobExecutionHistory: async (): Promise<JobExecution[]> => {
    const response = await api.get<JobExecution[]>('/operations/jobs/history');
    return response.data;
  },

  /**
   * Get system health
   */
  getSystemHealth: async (): Promise<SystemHealth> => {
    const response = await api.get<SystemHealth>('/operations/system-health');
    return response.data;
  }
};

// Pipeline API
export const pipelineApi = {
  /**
   * Get all pipelines
   */
  getAllPipelines: async (): Promise<Pipeline[]> => {
    const response = await api.get<Pipeline[]>('/pipelines');
    return response.data;
  },

  /**
   * Get pipeline by ID
   * @param id - Pipeline ID
   */
  getPipelineById: async (id: string): Promise<Pipeline> => {
    const response = await api.get<Pipeline>(`/pipelines/${id}`);
    return response.data;
  }
};

// Access Request API
export const accessApi = {
  /**
   * Get my access requests
   * @param userId - User ID
   */
  getMyRequests: async (userId?: string): Promise<AccessRequest[]> => {
    const response = await api.get<AccessRequest[]>('/access-requests/my-requests', {
      params: { userId }
    });
    return response.data;
  },

  /**
   * Get pending approvals
   * @param userId - User ID
   */
  getPendingApprovals: async (userId?: string): Promise<AccessRequest[]> => {
    const response = await api.get<AccessRequest[]>('/access-requests/pending-approvals', {
      params: { userId }
    });
    return response.data;
  }
};

// Legacy Applications API
export const legacyApi = {
  /**
   * Get all applications
   */
  getAllApplications: async (): Promise<LegacyApplication[]> => {
    const response = await api.get<LegacyApplication[]>('/legacy-apps');
    return response.data;
  },

  /**
   * Get application by ID
   * @param id - Application ID
   */
  getApplicationById: async (id: string): Promise<LegacyApplication> => {
    const response = await api.get<LegacyApplication>(`/legacy-apps/${id}`);
    return response.data;
  }
};

// Dashboard API
export const dashboardApi = {
  /**
   * Get user dashboard
   * @param userId - User ID
   */
  getUserDashboard: async (userId?: string): Promise<UserDashboard> => {
    const response = await api.get<UserDashboard>('/dashboard/user', {
      params: { userId }
    });
    return response.data;
  },

  /**
   * Get pending actions
   * @param userId - User ID
   */
  getPendingActions: async (userId?: string): Promise<any> => {
    const response = await api.get('/dashboard/pending-actions', {
      params: { userId }
    });
    return response.data;
  },

  /**
   * Get notifications
   * @param userId - User ID
   */
  getNotifications: async (userId?: string): Promise<any> => {
    const response = await api.get('/dashboard/notifications', {
      params: { userId }
    });
    return response.data;
  }
};

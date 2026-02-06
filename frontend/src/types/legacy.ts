// Legacy Application types

export type AppStatus = 'ACTIVE' | 'DEPRECATED' | 'MIGRATION_PLANNED';

export interface LegacyApplication {
  id: string;
  name: string;
  description: string;
  technology: string;
  owner: string;
  deploymentYear: number;
  status: AppStatus;
  dataDependencies: string[];
  associatedPipelines: number;
  migrationPlan: string | null;
  documentationUrl: string;
  contactEmail: string;
  lastUpdated: string;
}

// Access Request types

export type ResourceTypes = 'TABLE' | 'API' | 'PIPELINE';
export type AccessLevel = 'READ' | 'WRITE' | 'ADMIN';
export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

export interface AccessRequest {
  id: string;
  requester: string;
  resourceType: ResourceTypes;
  resourceId: string;
  resourceName: string;
  accessLevel: AccessLevel;
  justification: string;
  duration: 'TEMPORARY' | 'PERMANENT';
  expiryDate: string | null;
  status: RequestStatus;
  submittedAt: string;
  reviewedBy: string | null;
  reviewedAt: string | null;
  comments: string | null;
}
